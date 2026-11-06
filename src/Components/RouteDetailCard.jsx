import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import React from 'react';

const RouteDetailsCard = () => {
    const navigate = useNavigate();
    const { origin, destination } = useParams();

    const routeDetails = {
        title: "Shimla → Manali",
        totalDistance: "245 km",
        estimatedTime: "7h 30m",
        originName: "Shimla",
        destinationName: "Manali",
        routeName: "NH5 (Theog - Kullu)"
    };

    return (
        <div className="max-w-350 mx-auto p-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm max-w-2xl">

                <div className="flex justify-between items-center pb-4">
                    <div className="flex items-center gap-2">

                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 border border-gray-200">
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-700">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75h12m-12 5.25h12m-12 5.25h12M3 6.75h.008v.008H3V6.75zm0 5.25h.008v.008H3V12zm0 5.25h.008v.008H3v-.008z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-[#003E37]">
                            {routeDetails.title}
                        </h2>
                    </div>



                    {/* weather */}
                    <div className="text-gray-600">
                        <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5m0 15V21m-9-9h1.5m15 0H21m-4.303-6.303l-1.06 1.06m-9.192 9.192l-1.06 1.06m11.314 0l-1.06-1.06M6.303 6.303l-1.06-1.06M20.25 10.5a6 6 0 11-12 0 6 6 0 0112 0z" />
                        </svg>
                    </div>



                </div>






                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-100">
                    <div>
                        <div className="text-2xl font-bold text-gray-900">{routeDetails.totalDistance}</div>
                        <div className="text-sm font-medium text-gray-500 mt-0.5">Total Distance</div>
                    </div>
                    <div className="border-l border-gray-200 pl-4">
                        <div className="flex items-center gap-1.5 text-2xl font-bold text-gray-900">
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-700">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{routeDetails.estimatedTime}</span>
                        </div>
                        <div className="text-sm font-medium text-gray-500 mt-0.5">Estimated Travel Time</div>
                    </div>
                </div>



                <div className="py-6 space-y-5 max-w-md">






                    <div className="flex items-start gap-3">
                        <div className="text-gray-500 mt-0.5">
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-gray-500 font-medium text-sm">Origin</div>
                            <div className="text-gray-900 font-semibold text-base mt-0.5">{routeDetails.originName}</div>
                        </div>
                    </div>







                    <div className="flex items-start gap-3">
                        <div className="text-gray-500 mt-0.5">
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-gray-500 font-medium text-sm">Destination</div>
                            <div className="text-gray-900 font-semibold text-base mt-0.5">{routeDetails.destinationName}</div>
                        </div>
                    </div>






                    <div className="flex items-start gap-3">
                        <div className="text-gray-500 mt-0.5">
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-gray-500 font-medium text-sm">Route</div>
                            <div className="text-gray-900 font-semibold text-base mt-0.5">{routeDetails.routeName}</div>
                        </div>
                    </div>
                </div>





                <button className="w-full bg-[#003E37] text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-95 transition-opacity mt-4">
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                    </svg>
                    View on Map &rarr;
                </button>



            </div>
        </div>
    );
};

export default RouteDetailsCard;