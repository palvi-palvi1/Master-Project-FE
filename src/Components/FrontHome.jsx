import heroBg from '../assets/HeroSection.jpg';

const FrontHome = () => {
    return (
        <div className="relative w-full">
            <div
                className="relative w-full h-115 bg-cover bg-center flex items-center px-8 md:px-20"
                style={{
                    backgroundImage: `url(${heroBg})`
                }}
            >
                <div className="max-w-125 flex flex-col items-start space-y-2 z-10">

                    <p className="text-[13px] font-bold tracking-widest uppercase text-[#0B3E37]">
                        EXPLORE HIMACHAL WITH EASE
                    </p>

                    <h1 className="text-[52px] font-normal font-serif leading-[1.08] text-[#000000]">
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