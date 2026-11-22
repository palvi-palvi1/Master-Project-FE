import React from 'react';
import RoutePageHeroSection from "../Components/RoutePageHeroSection.jsx";
import Map from '../Components/Map.jsx';
import RouteDetailCard from "../Components/RouteDetailCard.jsx";
import Button from "../Components/Button.jsx";
const RouteDetail = () => {

    return (
        <div>
            <RoutePageHeroSection/>
            <Map/>
            <RouteDetailCard/>
            <Button/>
        </div>
    );
};

export default RouteDetail;