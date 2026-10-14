import React from 'react';
import heroBg from '../assets/HeroSection.jpg';
const FrontHome = () => {
    return (
        <div className="relative w-full">
            <div className="relative w-full h-130 bg-cover bg-center flex items-center px-8 md:px-20"
            style={{
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), url(${heroBg})`
            }}>
                <div className="max-w 500px flex flex-col items-start space-y-4 z-10">

                     <p className="text-[13px] font-bold tracking-widest uppercase text-[#0B3E37]">
                          EXPLORE HIMACHAL WITH EASE
                     </p>

                     <h1 className="text-[52px] font-normal font-serif leading-12.5 text-[#000000]">
                           Find Your Bus <br /> in Himachal Pradesh
                     </h1>

                     <p className="text-[18px] font-normal text-[#000000]">
                          Enter your origin and destination to view your route on map.
                     </p>
                </div>



            </div>


        </div>
    );
};

export default FrontHome;