
import { useLocation } from "react-router-dom";
import { Route as RouteIcon, Clock, MapPin, GitFork } from "lucide-react";

const RouteDetail = () => {
    const location = useLocation();
    const journey = location.state?.journey;

    if (!journey) {
        return (
            <div className="fixed left-8 top-88.75 z-50 w-full max-w-[320px] rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:left-12">
                <p className="text-xs text-gray-600">
                    Route details are not available. Please search for a route again.
                </p>
            </div>
        );
    }

    const distance = journey.distance;
    const travelTime = journey.travelTime;
    const fare = journey.fare;

    const stations = Array.isArray(journey.steps) ? journey.steps : [];

    const origin =
        stations.length > 0
            ? stations[0]
            : journey.origin || journey.from || "N/A";

    const destination =
        stations.length > 1
            ? stations[stations.length - 1]
            : journey.destination || journey.to || "N/A";

    const intermediateStations = stations.slice(1, -1);

    const roadNames = [
        ...new Set(
            (journey.legs || [])
                .map((leg) => leg?.bus?.road)
                .filter(Boolean)
                .flatMap((road) => road.split("/"))
                .map((road) => road.trim())
                .filter(Boolean)
        ),
    ];

    const routeSummary =
        roadNames.length > 0
            ? roadNames.join(" / ")
            : journey.type || "Direct Route";

    return (
        <div className="fixed left-8 top-88.75 z-50 w-82.5 max-w-[calc(100vw-4rem)] sm:left-12">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 text-gray-900 shadow-md">

                <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="shrink-0 rounded-md border border-gray-800 p-1.5">
                            <RouteIcon className="h-4 w-4 text-gray-900" />
                        </div>

                        <h2 className="truncate text-base font-bold tracking-tight text-gray-900">
                            {origin} → {destination}
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-2 items-center py-1.5">
                    <div className="pr-3">
                        <p className="text-xl font-bold leading-tight text-gray-900">
                            {distance != null ? `${distance} km` : "N/A"}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                            Total Distance
                        </p>
                    </div>

                    <div className="border-l border-gray-200 pl-4">
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 shrink-0 text-gray-800" />
                            <p className="text-base font-bold leading-tight text-gray-900">
                                {travelTime || "N/A"}
                            </p>
                        </div>
                        <p className="mt-0.5 text-xs text-gray-500">
                            Est. Time
                        </p>
                    </div>
                </div>

                <hr className="my-4 border-gray-200" />

                <div className="space-y-4">

                    <div className="relative space-y-4">

                        <div className="absolute left-[9px] top-3 bottom-3 w-0.5 bg-emerald-100"></div>

                        {/* Origin */}
                        <div className="relative flex items-center gap-3">
                            <MapPin className="h-5 w-5 shrink-0 fill-emerald-100 text-emerald-700 z-10" />

                            <div>
                                <p className="text-xs text-emerald-700 font-medium">
                                    Starting Point
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    {origin}
                                </p>
                            </div>
                        </div>

                        {intermediateStations.map((station, index) => (
                            <div
                                key={index}
                                className="relative flex items-center gap-3"
                            >
                                <span className="ml-[5px] h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-300 ring-2 ring-white z-10"></span>

                                <p className="text-xs font-medium text-gray-500">
                                    {station}
                                </p>
                            </div>
                        ))}

                        <div className="relative flex items-center gap-3">
                            <MapPin className="h-5 w-5 shrink-0 fill-red-100 text-red-500 z-10" />

                            <div>
                                <p className="text-xs text-red-500 font-medium">
                                    Final Destination
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    {destination}
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="flex items-start gap-3 border-t border-gray-100 pt-3">
                        <GitFork className="mt-1 h-4 w-4 shrink-0 text-gray-700" />

                        <div>
                            <p className="text-xs text-gray-500">Route</p>
                            <p className="text-sm font-semibold text-gray-900">
                                {routeSummary}
                            </p>
                        </div>
                    </div>

                </div>

                {/* Fare */}
                {fare != null && (
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
                        <span className="text-gray-500">Fare</span>
                        <span className="font-semibold text-gray-900">
                            ₹{fare}
                        </span>
                    </div>
                )}

            </div>
        </div>
    );
};

export default RouteDetail;
