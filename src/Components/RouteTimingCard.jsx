import { useEffect, useState } from 'react';
import axios from 'axios';
import {useParams} from "react-router-dom";
import { Link } from "react-router-dom";
import React from 'react';


const RouteTimingCard = () => {
    const navigate = useNavigate();
    const { origin, destination } = useParams();


    const busDetails = {
        operatorName: "Laxmi Holidays",
        departureTime: "09:00 am",
        arrivalTime: "04:30 pm"
    };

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


                <div className="mt-2 flex justify-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-[#003E37] text-white text-sm font-semibold px-6 py-2.5 rounded-lg flex items-center justify-center space-x-2 cursor-pointer w-full max-w-xs transition-colors hover:bg-[#002b26]"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Results</span>
                    </button>
                </div>

            </div>

        </div>
    );
};

export default RouteTimingCard;
