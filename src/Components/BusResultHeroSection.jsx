import heroBg from '../assets/BusHero.jpg';
import { useParams } from "react-router-dom";

const BusResultHeroSection = () => {
    const { origin, destination } = useParams();

    return (
        <div className="relative w-full">
            <div
                className="relative w-full h-70 bg-cover bg-center flex items-center px-8 md:px-20"
                style={{
                    backgroundImage: `url(${heroBg})`
                }}
            >
                <div className="max-w-3xl flex flex-col items-start space-y-0 z-10">
                    <p className="text-[13px] font-bold tracking-widest uppercase text-[#0B3E37] mb-1">
                        EXPLORE HIMACHAL WITH EASE
                    </p>

                    <h1 className="text-[42px] lg:text-[50px] font-normal font-serif leading-none text-[#000000] whitespace-nowrap">
                        Buses from {origin} to {destination}
                    </h1>

                    <p className="text-[18px] font-normal text-[#000000] mt-1">
                        Comfortable rides, scenic routes, unforgettable journeys.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BusResultHeroSection;