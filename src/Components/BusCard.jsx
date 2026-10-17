import React from 'react';
import { Mountain, ArrowRight} from 'lucide-react';
import busImg from '../assets/Bus.jpg';

const BusCard = () => {
    return (
        <div className="max-w-350 mx-auto p-4">
            <h2 className="text-3xl font-serif font-bold text-black mb-6">
                Available Buses
            </h2>


            <div className="bg-white border border-gray-300 rounded-xl p-4 mb-4 flex items-center justify-between shadow-sm">

                <div className="flex items-center space-x-4 border-r border-gray-200 pr-6">
                    <img src={busImg} alt="Bus" className="w-24 h-16 rounded-md object-cover"/>
                <div>
                    <h3 className="text-xl font-serif font-bold text-gray-900">Snow Valley Travels</h3>
                    <p className="text-xs text-gray-500 font-medium mt-1">Safe . Comfortable . Reliable</p>
                </div>
                </div>

                <div className="flex items-center space-x-6 px-6">
                    <div className="text-center">
                        <p className="text-base font-bold text-black">08:00 AM</p>
                        <p className="text-xs text-gray-600">Shimla</p>
                    </div>

                    <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-black rounded-full"></span>
                        <div className="w-32 h-px bg-black"></div>
                        <span className="w-2 h-2 bg-black rounded-full"></span>
                    </div>

                    <div className="text-center">
                        <p className="text-base font-bold text-black">03:00 PM</p>
                        <p className="text-xs text-gray-600">Manali</p>
                    </div>
                </div>
                <div className="flex items-center space-x-6 border-l border-gray-200 pl-6">
                    <div>
                        <p className="text-xl font-bold text-black">₹ 800</p>
                        <p className="text-xs text-gray-500">per seat</p>
                    </div>

                    <button className="bg-[#003E37] text-white text-sm font-semibold px-4 py-2.5 rounded-lg flex items-center space-x-2">
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>


            </div>

        </div>
    );
};

export default BusCard;