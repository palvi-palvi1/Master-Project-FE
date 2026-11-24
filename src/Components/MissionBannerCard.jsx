import missionImage from '../assets/missionImage.png';

const MissionBannerCard = () => {
    return (
        <div className="w-full bg-white py-3 px-4">
            <div className="relative max-w-277.5 mx-auto bg-[#E3EFEA] border border-[#D5E4DC] rounded-2xl p-8 md:py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 min-h-55 overflow-hidden">

                <div className="flex flex-col text-left max-w-full md:max-w-[60%] z-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#0B3E37] mb-4">
                        Our Mission
                    </h2>
                    <p className="text-[#374151] text-sm md:text-base leading-relaxed">
                        Our mission is to make traveling through Himachal Pradesh safe, comfortable, and stress-free.
                        We offer a wide range of bus options and interactive maps to help you plan your journey with ease.
                        Dedicated to complete customer satisfaction, we ensure every trip is seamless and reliable from start to finish.
                    </p>
                </div>

                <div className="relative md:absolute bottom-0 right-4 md:right-8 lg:right-12 w-full md:w-70 lg:w-85 flex justify-end items-end h-40 md:h-50 pointer-events-none">
                    <img
                        src={missionImage}
                        alt="Himachal Mountains"
                        className="max-h-full w-auto object-contain object-bottom transform translate-y-2 md:translate-y-4"
                    />
                </div>

            </div>
        </div>
    );
};

export default MissionBannerCard;