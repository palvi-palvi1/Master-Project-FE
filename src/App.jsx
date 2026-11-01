import { Route, Routes } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import AboutPage from './Pages/AboutPage';
import NavBar from './Components/NavBar';
import BusResultsPage from './Pages/BusResultsPage';
import RouteDetail from './Pages/RouteDetail';

function App() {
    return (
        <div>
            <NavBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/bus-results/:origin/:destination" element={<BusResultsPage />} />
                <Route path="/route-detail/:origin/:destination" element={<RouteDetail />} />
            </Routes>
        </div>
    );
}

export default App;