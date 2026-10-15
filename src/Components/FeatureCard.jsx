import React from 'react';
import {BusFront, Map, Route, Text} from 'lucide-react';

const FeatureCard = () => {
    return (
        <div className="w-full max-w-275 mx-auto px-4 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">


                <div className="flex flex-col items-center text-center px-4 lg:border-r lg:border-gray-200">
                     <BusFront className="w-8 h-8 text-[#0B3E37] mb-3"/>
                     <h3 className="font-bold text-gray-900 mb-1">Wide Range</h3>
                     <p className="text-sm text-gray-600">Busses to all major & remote destinations</p>
                </div>


                <div className="flex flex-col items-center text-center px-4 lg:border-r lg:border-gray-200">
                    <Map className="w-8 h-8 text-[#0B3E37] mb-3"/>
                    <h3 className="font-bold text-gray-900 mb-1">Map View</h3>
                    <p className="text-sm text-gray-600">View your selected route clearly on the map.</p>
                </div>

                <div className="flex flex-col items-center text-center px-4 lg:border-r lg:border-gray-200">
                    <Route className="w-8 h-8 text-[#0B3E37] mb-3"/>
                    <h3 className="font-bold text-gray-900 mb-1">Wide Range</h3>
                    <p className="text-sm text-gray-600">Enter any origin and destination in Himachal Pradesh.</p>
                </div>

                <div className="flex flex-col items-center text-center px-4">
                    <Text className="w-8 h-8 text-[#0B3E37] mb-3"/>
                    <h3 className="font-bold text-gray-900 mb-1">Easy Planing</h3>
                    <p className="text-sm text-gray-600">Quickly explore routes between destinations.</p>
                </div>



            </div>
        </div>


    );
};

export default FeatureCard;