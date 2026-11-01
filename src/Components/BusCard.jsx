import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';
import {useParams} from "react-router-dom";
import { Link } from "react-router-dom";

const BusCard = () => {
    const [buses, setBuses] = useState([]);
    const { origin, destination } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:3000/bus?origin=${origin}&destination=${destination}`)
            .then(response => {
                setBuses(response.data);
            })
            .catch(error => {
                console.error('Error fetching buses:', error);
            });
    }, [origin, destination]);

    return (
        <div className="max-w-350 mx-auto p-4">

            {buses.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
                    <p className="text-lg font-medium text-gray-600">
                        No bus available for this route.
                    </p>
                </div>
            ) : (
                buses.map(bus => (
                <div key={bus._id} className="bg-white border border-gray-300 rounded-xl p-4 mb-4 flex items-center justify-between shadow-sm">

                    <div className="flex items-center space-x-4">
                        <div>
                            <h3 className="text-xl font-serif font-bold text-gray-900">{bus.operatorName}</h3>
                            <p className="text-xs text-gray-500 font-medium mt-1">Safe . Comfortable . Reliable</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 px-6">
                        <div className="text-center">
                            <p className="text-base font-bold text-black">{bus.departureTime}</p>
                            <p className="text-xs text-gray-600">{bus.origin}</p>
                        </div>

                        <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 bg-black rounded-full"></span>
                            <div className="w-32 h-px bg-black"></div>
                            <span className="w-2 h-2 bg-black rounded-full"></span>
                        </div>

                        <div className="text-center">
                            <p className="text-base font-bold text-black">{bus.arrivalTime}</p>
                            <p className="text-xs text-gray-600">{bus.destination}</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 border-l border-gray-200 pl-6">
                        <div>
                            <p className="text-xl font-bold text-black">₹ {bus.fare}</p>
                            <p className="text-xs text-gray-500">per seat</p>
                        </div>

                        <Link
                            to={`/route-detail/${origin}/${destination}`}

                            className="bg-[#003E37] text-white text-sm font-semibold px-4 py-2.5 rounded-lg flex items-center space-x-2 cursor-pointer">
                            <span>View Details</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                </div>
                )))}

        </div>
    );
};

export default BusCard;