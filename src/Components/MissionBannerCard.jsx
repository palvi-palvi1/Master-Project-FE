const MissionBannerCard = () => {
    return (
        <div className="w- full bg-white py-3 px-4">
            <div className="max-w-277.5 mx-auto bg-[#E3EFEA] border-[#D5E4DC] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">


                <div className="flex flex-col text-left max-w-150 ">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#0B3E37] mb-4">
                        Our Mission
                    </h2>
                    <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                        Our mission is to make traveling through Himachal Pradesh safe, comfortable, and stress-free.
                        We offer a wide range of bus options and interactive live maps to help you plan your journey with ease.
                        Dedicated to complete customer satisfaction, we ensure every trip is seamless and reliable from start to finish.
                    </p>
                </div>

            </div>


        </div>
    );
};

export default MissionBannerCard;