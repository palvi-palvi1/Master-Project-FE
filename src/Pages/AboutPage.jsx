import React from 'react';
import AboutHeroSection from "../Components/AboutHeroSection.jsx";
import ValueBadgeCard from "../Components/ValueBadgeCard.jsx";
import MissionBannerCard from "../Components/MissionBannerCard.jsx";

const AboutPage = () => {
    return (
        <div>
            <AboutHeroSection/>
            <ValueBadgeCard/>
            <MissionBannerCard/>

        </div>
    );
};

export default AboutPage;