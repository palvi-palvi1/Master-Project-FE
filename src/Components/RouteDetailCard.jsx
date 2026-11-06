import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from "react-router-dom";
import React from 'react';

const RouteTimingCard = () => {
    const navigate = useNavigate();


    const { origin, destination } = useParams();


    const [busDetails, setBusDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        const fetchBusData = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`http://localhost:3000/bus/${origin}/${destination}`);
                setBusDetails(response.data);
                setError(null);
            }


            catch (err) {
                console.error("Database retrieval error:", err);
                setError("Failed to load bus timing schedules from database.");
            } finally {
                setLoading(false);
            }
        };

        if (origin && destination) {
            fetchBusData();
        }
    }, [origin, destination]);


    if (loading) {
        return (
            <div className="max-w-350 mx-auto p-4 text-center text-gray-500 font-medium">
                Loading schedule files from database...
            </div>
        );
    }
    if (error || !busDetails) {
        return (
            <div className="max-w-350 mx-auto p-4 text-center text-red-500 font-medium">
                {error || "Bus timing schedule data unavailable."}
            </div>
        );
    }



    return (
        <div className="max-w-350 mx-auto p-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm max-w-2xl">

                <div className="pb-4 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-[#003E37]">
                        {busDetails.operatorName}
                    </h2>
                </div>

                <div className="py-6 space-y-4 max-w-md">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-500 font-medium text-sm">Departure</span>
                        <span className="text-gray-900 font-semibold text-base">{busDetails.departureTime}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-gray-500 font-medium text-sm">Arrival</span>
                        <span className="text-gray-900 font-semibold text-base">{busDetails.arrivalTime}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RouteTimingCard;