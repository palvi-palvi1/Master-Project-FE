
import { useParams } from 'react-router-dom';

import RoutePageHeroSection from "../Components/RoutePageHeroSection.jsx";
import Map from '../Components/Map.jsx';
import RouteDetailCard from "../Components/RouteDetailCard.jsx";
import Button from "../Components/Button.jsx";
import AdvisorCard from "../Components/AdvisoryCard.jsx";

const RouteDetail = () => {
    const { origin, destination } = useParams();

    return (
        <div>
            <RoutePageHeroSection />
            <Map />
            <RouteDetailCard />

            <AdvisorCard
                origin={origin}
                destination={destination}
            />

            <Button />
        </div>
    );
};

export default RouteDetail;
