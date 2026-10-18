import { useState} from "react";
import { MapPin, Search } from 'lucide-react';
import {useNavigate} from "react-router-dom";

const SearchCard = () => {
    const [ origin, setOrigin] = useState('');
    const [ destination, setDestination] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Origin:", origin, "Destination:", destination);
        navigate(`/bus-results/${(origin)}/${(destination)}`);


    }
    return (
        <div className="w-full max-w-300 mx-auto px-4 -mt-13 relative z-20">

            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-8 flex flex-col md:flex-row items-end gap-5 border border-gray-100">

                <div className="flex-1 w-full flex flex-col space-y-1.5">
                    <label className="text-[12px] font-semibold text-gray-700 tracking-wide">
                        From
                    </label>
                    <div className="flex items-center justify-between border border-gray-200 rounded-xl px-3.5 py-3 bg-white transition-all">
                        <div className="flex items-center w-full">
                            <MapPin className="w-4 h-4 text-gray-500 mr-2.5 shrink-0" />
                            <input
                                type="text"
                                value={origin}
                                onChange={(e) => setOrigin(e.target.value)}
                                placeholder="Enter origin city"
                                className="w-full text-sm outline-none text-gray-800 bg-transparent font-normal"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full flex flex-col space-y-1.5">
                    <label className="text-[12px] font-semibold text-gray-700 tracking-wide">
                        To
                    </label>
                    <div className="flex items-center justify-between border border-gray-200 rounded-xl px-3.5 py-3 bg-white transition-all">
                        <div className="flex items-center w-full">
                            <MapPin className="w-4 h-4 text-gray-500 mr-2.5 shrink-0" />
                            <input
                                type="text"
                                value={destination}
                                onChange={(e) =>setDestination(e.target.value)}
                                placeholder="Enter destination city"
                                className="w-full text-sm outline-none text-gray-800 bg-transparent font-normal"
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-auto">
                    <button
                        type="submit"
                        className="w-full md:w-auto bg-[#0B3E37] text-white px-7 py-3 rounded-xl font-medium text-sm flex items-center justify-center space-x-2.5 hover:bg-[#072a25] active:scale-[0.99] transition-all cursor-pointer shadow-sm h-11.5">
                        <Search className="w-4 h-4 stroke-[2.5]" />
                        <span className="font-semibold">
                            Search Buses
                        </span>
                    </button>
                </div>

            </form>
        </div>
    );
};

export default SearchCard;