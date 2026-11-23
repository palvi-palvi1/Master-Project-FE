import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { API_BASE_URL } from "../config/api";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const LEG_COLORS = ["#2563eb", "#d97706", "#16a34a", "#9333ea", "#dc2626"];
const clean = (v) => String(v ?? "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");

const getStreetRoute = async (coordinates) => {
    const waypoints = coordinates.map(([lat, lon]) => `${lon},${lat}`).join(";");
    const { data } = await axios.get(
        `https://router.project-osrm.org/route/v1/driving/${waypoints}`,
        { params: { overview: "full", geometries: "geojson", steps: false } }
    );

    if (data.code !== "Ok" || !data.routes?.[0]?.geometry?.coordinates?.length) {
        throw new Error(data.message || "No street route found");
    }

    return data.routes[0].geometry.coordinates.map(([lon, lat]) => [lat, lon]);
};

const Map = () => {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const layers = useRef({ markers: null, routes: null });
    const journey = useLocation().state?.journey;

    useEffect(() => {
        if (!mapRef.current || mapInstance.current) return;

        const map = L.map(mapRef.current).setView([31.1048, 77.1734], 7);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
        }).addTo(map);

        mapInstance.current = map;
        layers.current = {
            markers: L.layerGroup().addTo(map),
            routes: L.layerGroup().addTo(map)
        };

        return () => {
            map.remove();
            mapInstance.current = null;
        };
    }, []);

    useEffect(() => {
        if (!mapInstance.current || !journey?.steps?.length) return;
        let cancelled = false;

        axios
            .post(`${API_BASE_URL}/city/route-coordinates`, { steps: journey.steps })
            .then(({ data: points = [] }) => {
                if (cancelled || points.length < 2) return;

                layers.current.markers.clearLayers();
                layers.current.routes.clearLayers();

                const findPt = (val) =>
                    points.find((p) => String(p.id) === String(val).trim() || clean(p.name) === clean(val));

                const transfers = new Set(
                    (journey.legs || []).slice(0, -1).map((l) => clean(findPt(l.bus?.destination)?.name))
                );

                points.forEach((pt, idx) => {
                    const isEnd = idx === 0 || idx === points.length - 1;
                    const isTransfer = transfers.has(clean(pt.name));

                    const marker = isEnd
                        ? L.marker([pt.lat, pt.lon], { icon: defaultIcon })
                        : L.circleMarker([pt.lat, pt.lon], {
                            radius: isTransfer ? 7 : 5,
                            color: isTransfer ? "#d97706" : "#2563eb",
                            fillColor: isTransfer ? "#f59e0b" : "#ffffff",
                            fillOpacity: 1,
                            weight: 2
                        });

                    marker.bindPopup(`<strong>${pt.name}</strong>`).addTo(layers.current.markers);
                });

                mapInstance.current.fitBounds(
                    L.latLngBounds(points.map((point) => [point.lat, point.lon])),
                    { padding: [50, 50] }
                );

                const streetRoutes = (journey.legs || []).map(async (leg, i) => {
                    const b = leg.bus;
                    if (!b) return null;

                    const inter = Array.isArray(b.intermediateStations)
                        ? b.intermediateStations
                        : String(b.intermediateStations || "").split(",");

                    const stops = [b.origin, ...inter, b.destination];
                    const matchedStops = stops.map(findPt);

                    if (matchedStops.length < 2 || matchedStops.some((point) => !point)) {
                        console.error(`Street route error: could not locate every stop for bus ${i + 1}`);
                        return null;
                    }

                    return {
                        index: i,
                        bus: b,
                        coordinates: await getStreetRoute(
                            matchedStops.map((point) => [point.lat, point.lon])
                        )
                    };
                });

                Promise.allSettled(streetRoutes).then((results) => {
                    if (cancelled) return;

                    const routeBounds = [];
                    results.forEach((result) => {
                        if (result.status === "rejected") {
                            console.error("Street route error:", result.reason);
                            return;
                        }

                        const route = result.value;
                        if (!route) return;

                        routeBounds.push(...route.coordinates);
                        L.polyline(route.coordinates, {
                            color: LEG_COLORS[route.index % LEG_COLORS.length],
                            weight: 5,
                            opacity: 0.9
                        })
                            .bindPopup(`<strong>Bus ${route.index + 1}:</strong> ${route.bus.operatorName || "Bus"}`)
                            .addTo(layers.current.routes);
                    });

                    if (routeBounds.length) {
                        mapInstance.current.fitBounds(L.latLngBounds(routeBounds), {
                            padding: [50, 50]
                        });
                    }
                });
            })
            .catch((err) => !cancelled && console.error("Route coordinates error:", err));

        return () => {
            cancelled = true;
        };
    }, [journey]);

    return (
        <div className="max-w-4xl mx-auto my-8 px-4">
            <div
                ref={mapRef}
                style={{ height: "370px", width: "100%" }}
                className="rounded-2xl shadow-md border border-gray-200 overflow-hidden z-0"
            />
        </div>
    );
};

export default Map;
