import React from 'react';
import {Shield, BusFront, Heart} from "lucide-react";


const ValueBadgeCard = () => {
    return (
        <div className="flex justify-start items-center py-12 bg-white px-8 md:px-20">
            <div className="flex flex-row justify-start items-center gap-12">


                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-[#E3EFEA] flex items-center justify-center m-3">
                        <Shield className="w-8 h-8 text-[#0B3E37] stroke-1"/>
                    </div>
                    <p className="font-bold text-gray-900 text-sm"> Safe & Reliable <br /> Travel</p>
                </div>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-[#E3EFEA] flex items-center justify-center m-3">
                        <BusFront className="w-8 h-8 text-[#0B3E37] stroke-1"/>
                    </div>
                    <p className="font-bold text-gray-900 text-sm"> Wide Range of <br /> Bus Options</p>
                </div>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-[#E3EFEA] flex items-center justify-center m-3">
                        <Heart className="w-8 h-8 text-[#0B3E37] stroke-1"/>
                    </div>
                    <p className="font-bold text-gray-900 text-sm">Customer <br /> Satisfaction</p>
                </div>

            </div>

        </div>
    );
};

export default ValueBadgeCard;