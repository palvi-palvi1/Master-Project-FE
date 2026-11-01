import React from 'react';
import BusResultHeroSection from "../Components/BusResultHeroSection.jsx";
import SearchCard from "../Components/SearchCard.jsx";
import BusCard from "../Components/BusCard.jsx";


const BusResultsPage = () => {
    return (
        <div>
            <BusResultHeroSection/>
            <SearchCard/>
            <BusCard/>

            <BusResultHeroSection />
            <SearchCard />
        </div>
    );
};

export default BusResultsPage;