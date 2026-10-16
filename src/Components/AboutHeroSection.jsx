import heroBg from '../assets/AboutImage.jpg'

const AboutPage = () => {
    return (
        <div className="relative w-full">
            <div
                className="relative w-full h-80 bg-cover bg-center justify-end flex items-center px-8 md:px-20"
                style={{
                    backgroundImage: `url(${heroBg})`
                }}
            >
                <div className="max-w-125 flex flex-col items-start mr-1 space-y-2 z-10">

                    <p className="text-[18px] font-normal font-serif leading-none text-[#000000]">
                        About Us
                    </p>

                    <h1 className="text-[48px] font-normal font-serif leading-none text-[#000000]">
                        Himachal Bus Finder
                    </h1>

                    <p className="text-[8px] font-bold tracking-widest uppercase text-[#0B3E37]">
                        Connecting people with the breathtaking beauty of Himachal Pradesh.
                    </p>


                    <p className="text-[13px] font-normal text-[#000000]">
                        Himachal Bus Finder is a travel platform built with a simple vision to make <br />
                        bus travel in Himachal Pradesh easy, reliable and stress-free. We understand <br />
                        how special this region is, and we want every traveler to experience its beauty <br />
                        without worrying about transportation.
                    </p>

                </div>
            </div>
        </div>
    );
};

export default AboutPage;