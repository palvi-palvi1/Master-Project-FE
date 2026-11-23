
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BusFront, Clock, ArrowRight } from "lucide-react";
import { API_BASE_URL } from "../config/api";

const MAX_WAIT_MINUTES = 250;

const toMinutes = (time) => {
    if (!time) return NaN;

    const [clock, period = ""] = String(time).trim().split(/\s+/);
    let [hours, minutes] = clock.split(":").map(Number);

    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return NaN;

    if (period.toUpperCase() === "PM" && hours !== 12) hours += 12;
    if (period.toUpperCase() === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
};

const getBusArrival = (bus, departure) => {
    const start = toMinutes(bus.departureTime);
    let end = toMinutes(bus.arrivalTime);

    if (!Number.isFinite(start) || !Number.isFinite(end)) return NaN;

    if (end < start) end += 1440;

    return departure + end - start;
};

const formatTime = (minutes) => {
    if (!Number.isFinite(minutes)) return "N/A";

    const day = Math.floor(minutes / 1440);
    const time = ((minutes % 1440) + 1440) % 1440;

    const hours = Math.floor(time / 60);
    const mins = time % 60;
    const period = hours >= 12 ? "PM" : "AM";

    const formatted = `${String(hours % 12 || 12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${period}`;

    return day > 0 ? `${formatted} (+${day} day)` : formatted;
};

const formatDuration = (minutes) => {
    if (!Number.isFinite(minutes) || minutes < 0) return "N/A";

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return hours ? `${hours}h ${mins}m` : `${mins}m`;
};

const getStops = (bus) => {
    let stops = bus?.intermediateStations || [];

    if (typeof stops === "string") stops = stops.split(",");

    if (!Array.isArray(stops)) return [];

    return stops
        .map((stop) =>
            typeof stop === "object"
                ? stop.city || stop.City || stop.name || ""
                : String(stop).trim()
        )
        .filter((stop) => stop && stop.toLowerCase() !== "direct route");
};

const resolveCityName = (cities, id) => {
    const city = cities.find(
        (item) => String(item.ID ?? item.id) === String(id)
    );
    return city?.City ?? city?.city ?? String(id);
};

const resolveCityId = (cities, value) => {
    const query = String(value ?? "").trim().toLowerCase();
    const city = cities.find(
        (item) =>
            String(item.ID ?? item.id) === query ||
            (item.City ?? item.city)?.toLowerCase() === query
    );
    return city ? String(city.ID ?? city.id) : null;
};

const expandBusSegments = (buses, cities) => {
    const segments = [];

    buses.forEach((bus) => {
        const originId = String(bus.origin);
        const destId = String(bus.destination);
        const dep = toMinutes(bus.departureTime);
        const arr = getBusArrival(bus, dep);
        const totalDist = Number(bus.distanceKm);
        const totalFare = Number(bus.fare) || 0;

        if (
            !Number.isFinite(dep) ||
            !Number.isFinite(arr) ||
            !Number.isFinite(totalDist) ||
            totalDist <= 0
        ) return;

        const duration = arr - dep;
        const interIds = getStops(bus)
            .map((name) => resolveCityId(cities, name))
            .filter(Boolean);

        const stopIds = [originId, ...interIds, destId].filter(
            (id, idx, arrIds) => idx === 0 || id !== arrIds[idx - 1]
        );
        const hops = stopIds.length - 1;
        if (hops < 1) return;

        for (let i = 0; i < stopIds.length - 1; i++) {
            for (let j = i + 1; j < stopIds.length; j++) {
                const startRatio = i / hops;
                const spanRatio = (j - i) / hops;
                const segDep = Math.round(dep + duration * startRatio) % 1440;
                const segDur = Math.max(15, Math.round(duration * spanRatio));
                const segDist = Math.max(1, Math.round(totalDist * spanRatio));
                const segFare = Math.max(10, Math.round(totalFare * spanRatio));
                const subStops = stopIds
                    .slice(i + 1, j)
                    .map((id) => resolveCityName(cities, id));

                segments.push({
                    ...bus,
                    origin: stopIds[i],
                    destination: stopIds[j],
                    departureMinutes: segDep,
                    durationMinutes: segDur,
                    distanceKm: segDist,
                    fare: segFare,
                    intermediateStations: subStops,
                    isFullRoute: i === 0 && j === stopIds.length - 1
                });
            }
        }
    });

    return segments;
};

const dijkstraBusRoute = (segments, start, end) => {
    const distances = {};
    const arrivalAt = {};
    const previous = {};
    const visited = new Set();

    segments.forEach((seg) => {
        distances[String(seg.origin)] = Infinity;
        distances[String(seg.destination)] = Infinity;
    });

    if (!(start in distances) || !(end in distances)) return null;

    distances[start] = 0;
    arrivalAt[start] = null;

    while (true) {
        let current = null;
        let smallestDist = Infinity;

        for (const city in distances) {
            if (!visited.has(city) && distances[city] < smallestDist) {
                smallestDist = distances[city];
                current = city;
            }
        }

        if (current === null || current === end) break;
        visited.add(current);

        segments.forEach((seg) => {
            const from = String(seg.origin);
            const to = String(seg.destination);

            if (from !== current || visited.has(to)) return;
            if (current === start && to === end) return;

            const dist = Number(seg.distanceKm);
            if (!Number.isFinite(dist) || dist <= 0) return;

            let departure = seg.departureMinutes;
            if (arrivalAt[current] !== null) {
                while (departure < arrivalAt[current]) departure += 1440;
                if (departure - arrivalAt[current] > MAX_WAIT_MINUTES) return;
            }

            const arrival = departure + seg.durationMinutes;

            const candidateDist = distances[current] + dist;
            if (
                candidateDist < distances[to] ||
                (candidateDist === distances[to] && arrival < arrivalAt[to])
            ) {
                distances[to] = candidateDist;
                arrivalAt[to] = arrival;
                previous[to] = { from: current, bus: seg, departure, arrival };
            }
        });
    }

    if (distances[end] === Infinity) return null;

    const legs = [];
    let step = end;
    while (previous[step]) {
        const record = previous[step];
        legs.unshift({
            bus: record.bus,
            departure: record.departure,
            arrival: record.arrival
        });
        step = record.from;
    }

    if (legs.length < 2 || legs.length > 4) return null;

    return {
        distance: distances[end],
        firstDeparture: legs[0].departure,
        arrival: legs[legs.length - 1].arrival,
        legs
    };
};

const BusCard = () => {
    const { origin, destination } = useParams();
    const navigate = useNavigate();

    const [buses, setBuses] = useState([]);
    const [cities, setCities] = useState([]);
    const [expanded, setExpanded] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadData = async () => {
            try {
                const [busRes, cityRes] = await Promise.all([
                    axios.get(`${API_BASE_URL}/bus`),
                    axios.get(`${API_BASE_URL}/city`)
                ]);

                setBuses(Array.isArray(busRes.data) ? busRes.data : []);
                setCities(Array.isArray(cityRes.data) ? cityRes.data : []);
            } catch (err) {
                console.error(err);
                setError("Unable to load bus routes. Check your backend.");
            } finally {
                setLoading(false);
            }
        };

        void loadData();
    }, []);

    const results = useMemo(() => {
        if (!buses.length || !cities.length) return [];

        const start = resolveCityId(cities, origin);
        const end = resolveCityId(cities, destination);

        if (!start || !end || start === end) return [];

        const segments = expandBusSegments(buses, cities);
        const journeys = [];

        const directMatches = segments.filter(
            (seg) => String(seg.origin) === start && String(seg.destination) === end
        );
        const chosenDirects = directMatches.some((s) => s.isFullRoute)
            ? directMatches.filter((s) => s.isFullRoute)
            : directMatches.slice(0, 4);

        chosenDirects.forEach((seg) => {
            const departure = seg.departureMinutes;
            const arrival = departure + seg.durationMinutes;

            journeys.push({
                type: "Direct",
                from: resolveCityName(cities, start),
                to: resolveCityName(cities, end),
                legs: [{ bus: seg, departure, arrival }],
                departure,
                arrival,
                fare: seg.fare,
                distance: seg.distanceKm,
                travelTime: formatDuration(seg.durationMinutes),
                steps: [
                    resolveCityName(cities, start),
                    ...getStops(seg),
                    resolveCityName(cities, end)
                ]
            });
        });

        const connection = dijkstraBusRoute(segments, start, end);
        if (connection) {
            const steps = [];
            connection.legs.forEach((leg, index) => {
                if (index === 0) steps.push(resolveCityName(cities, leg.bus.origin));
                steps.push(...getStops(leg.bus));
                steps.push(resolveCityName(cities, leg.bus.destination));
            });
            const fare = connection.legs.reduce(
                (sum, leg) => sum + (Number(leg.bus.fare) || 0),
                0
            );
            if (!journeys.length || connection.distance <= journeys[0].distance * 1.15) {
                journeys.push({
                    type: "Connecting",
                    from: resolveCityName(cities, start),
                    to: resolveCityName(cities, end),
                    legs: connection.legs,
                    departure: connection.firstDeparture,
                    arrival: connection.arrival,
                    fare,
                    distance: connection.distance,
                    travelTime: formatDuration(
                        connection.arrival - connection.firstDeparture
                    ),
                    steps: steps.filter((stop, i) => i === 0 || stop !== steps[i - 1])
                });
            }
        }
        return journeys;
    }, [buses, cities, origin, destination]);

    const toggleCard = (cardKey) => {
        setExpanded((prev) => ({
            ...prev,
            [cardKey]: !prev[cardKey]
        }));
    };

    const handleDetails = (journey) => {
        navigate(`/route-detail/${origin}/${destination}`, {
            state: { journey }
        });
    };

    if (loading) return <p className="text-center py-10">Loading bus routes...</p>;
    if (error) return <p className="text-center py-10 text-red-600">{error}</p>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-2">Available Bus Routes</h2>
            <p className="text-gray-500 mb-6">{origin} → {destination}</p>

            {!results.length ? (
                <p className="text-center bg-white rounded-xl p-8">
                    No direct or connecting buses found.
                </p>
            ) : (
                <div className="space-y-5">
                    {results.map((journey, index) => {
                        const legs = journey.legs;
                        const firstBus = legs[0].bus;
                        const cardKey = `${origin}-${destination}-${index}`;
                        const isExpanded = !!expanded[cardKey];

                        return (
                            <div
                                key={`${journey.type}-${index}`}
                                className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">

                                    <div className="lg:col-span-2">
                                        <h3 className="font-bold text-lg">
                                            {firstBus.operatorName || "Bus Operator"}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            <Clock size={13} className="inline mr-1" />
                                            {journey.type === "Connecting"
                                                ? `${legs.length} Hops Connecting`
                                                : "Direct Bus"}
                                        </p>
                                    </div>

                                    <div className="lg:col-span-2">
                                        <p className="text-xl font-bold">
                                            {formatTime(journey.departure)}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {journey.from}
                                        </p>
                                    </div>

                                    <div className="lg:col-span-3 text-center">
                                        <p className="font-semibold">
                                            {journey.travelTime}
                                        </p>

                                        <div className="flex items-center gap-2 my-2">
                                            <div className="flex-1 border-t border-dashed" />
                                            <BusFront size={18} className="text-teal-700" />
                                            <div className="flex-1 border-t border-dashed" />
                                        </div>

                                        <p className="text-xs text-gray-500">
                                            {journey.type === "Connecting"
                                                ? `${legs.length} bus changes`
                                                : "Direct route"}
                                        </p>
                                    </div>

                                    {/* ARRIVAL */}
                                    <div className="lg:col-span-2">
                                        <p className="text-xl font-bold">
                                            {formatTime(journey.arrival)}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {journey.to}
                                        </p>
                                    </div>

                                    {/* TOTAL FARE */}
                                    <div className="lg:col-span-3 lg:text-right">
                                        <p className="text-2xl font-bold">
                                            ₹ {journey.fare}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Total fare
                                        </p>
                                    </div>
                                </div>

                                {/* BUTTONS */}
                                <div className="flex justify-end gap-3 mt-5 pt-4 border-t">
                                    <button
                                        onClick={() => toggleCard(cardKey)}
                                        className="bg-gray-100 hover:bg-gray-200 rounded-full px-5 py-2 text-sm font-semibold"
                                    >
                                        {isExpanded ? "Hide ↑" : "Show ↓"}
                                    </button>

                                    <button
                                        onClick={() => handleDetails(journey)}
                                        className="bg-teal-800 hover:bg-teal-900 text-white rounded-full px-6 py-2 text-sm font-semibold"
                                    >
                                        Details <ArrowRight size={15} className="inline ml-1" />
                                    </button>
                                </div>

                                {isExpanded && (
                                    <div className="mt-5 bg-gray-50 border rounded-xl p-4">

                                        <div className="mb-5">
                                            <h4 className="font-bold text-gray-800 mb-3">
                                                Intermediate Stations
                                            </h4>

                                            <div className="flex flex-wrap items-center gap-2">
                                                {journey.steps.map((stop, stopIndex) => (
                                                    <React.Fragment key={`${stop}-${stopIndex}`}>
                                                        <span
                                                            className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                                                                stopIndex === 0 ||
                                                                stopIndex === journey.steps.length - 1
                                                                    ? "bg-teal-100 text-teal-800"
                                                                    : "bg-white border text-gray-700"
                                                            }`}
                                                        >
                                                            {stop}
                                                        </span>

                                                        {stopIndex !== journey.steps.length - 1 && (
                                                            <ArrowRight
                                                                size={14}
                                                                className="text-gray-400"
                                                            />
                                                        )}
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="border-t border-gray-200 pt-4">
                                            {legs.map((leg, legIndex) => {
                                                const prevLeg = legs[legIndex - 1];
                                                const waitMins = prevLeg
                                                    ? leg.departure - prevLeg.arrival
                                                    : 0;

                                                return (
                                                    <div key={legIndex}>
                                                        {prevLeg && (
                                                            <div className="border-t border-gray-200 py-2 text-xs text-blue-700">
                                                                <Clock size={12} className="inline mr-1" />
                                                                Waiting time: {formatDuration(waitMins)}
                                                            </div>
                                                        )}

                                                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 py-4">
                                                            <div>
                                                                <p className="font-bold">
                                                                    {leg.bus.operatorName || "Bus Operator"}
                                                                </p>

                                                                <p className="text-sm text-gray-600 mt-1">
                                                                    {resolveCityName(cities, leg.bus.origin)}
                                                                    {" → "}
                                                                    {resolveCityName(cities, leg.bus.destination)}
                                                                </p>
                                                            </div>

                                                            <div className="md:text-right">
                                                                <p className="text-sm font-semibold">
                                                                    {formatTime(leg.departure)}
                                                                    {" - "}
                                                                    {formatTime(leg.arrival)}
                                                                </p>

                                                                <p className="font-bold text-teal-800 mt-1">
                                                                    ₹ {Number(leg.bus.fare) || 0}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}

                                            {/* TOTAL JOURNEY FARE */}
                                            <div className="border-t pt-3 flex justify-between font-semibold">
                                                <span>Total journey fare</span>
                                                <span className="text-teal-800">
                                                    ₹ {journey.fare}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default BusCard;
