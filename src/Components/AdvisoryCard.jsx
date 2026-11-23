import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { API_BASE_URL } from "../config/api";

const AdvisoryCard = ({ origin, destination }) => {
    const [advice, setAdvice] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!origin || !destination) return;

        fetch(`${API_BASE_URL}/api/travel-advisory-route`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ origin, destination }),
        })
            .then(async (res) => {
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message || "Unable to load advice.");
                }
                setError("");
                setAdvice(data);
            })
            .catch((err) => setError(err.message));

    }, [origin, destination]);

    const sections = [
        ["Scenic Views", advice?.scenicAttractions],
        ["Weather & Packing", advice?.weatherAndPacking],
        ["Road Advisory", advice?.roadSafety],
        ["Best Season", advice?.bestSeason],
    ];

    return (
        <div className="w-full lg:w-85 lg:fixed lg:right-6 lg:top-88 lg:max-h-112.5 lg:overflow-y-auto lg:z-1000 rounded-3xl bg-[#0B3C33] p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#135145] text-emerald-400">
                        <AlertTriangle className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">Traveler's Advisory</h2>
                        <p className="text-xs text-emerald-300/80 capitalize">{origin} → {destination}</p>
                    </div>
                </div>

                {!advice && !error && (
                    <p className="py-8 text-center text-xs text-emerald-200 animate-pulse">Preparing short travel tips...</p>
                )}

                {error && !advice && (
                    <p className="mt-4 rounded-xl border border-red-400/30 bg-red-950/50 p-3 text-xs text-red-200">{error}</p>
                )}

                {advice && (
                    <div className="space-y-3.5 text-xs leading-relaxed text-gray-200">
                        {sections.map(([title, text]) => text && (
                            <div key={title} className="flex items-start gap-2.5">
                                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                                <p>
                                    <span className="font-bold text-white">{title}: </span>
                                    {Array.isArray(text) ? text[0] : text}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs">
                <span className="font-medium text-emerald-300">H.P. Police Helpline:</span>
                <span className="rounded-lg bg-[#135145] px-3 py-1 font-mono font-bold text-white">112 / 1077</span>
            </div>
        </div>
    );
};

export default AdvisoryCard;
