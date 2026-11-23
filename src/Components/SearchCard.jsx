import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Search } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "https://onrender.com";

function SearchCard() {
    const [origin, setOrigin] = useState("");
    const [destination, setDestination] = useState("");
    const [cities, setCities] = useState([]);
    const [activeField, setActiveField] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${API_URL}/city`)
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setCities(data);
            })
            .catch((err) => console.error("Failed to load cities:", err));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!origin.trim() || !destination.trim()) {
            alert("Please enter both cities.");
            return;
        }
        setActiveField("");
        navigate(`/bus-results/${origin.trim()}/${destination.trim()}`);
    };

    const renderCityInput = (label, value, setValue) => {
        const filteredCities = cities.filter((item) =>
            item.City?.toLowerCase().startsWith(value.toLowerCase())
        );

        return (
            <div className="flex-1 w-full relative">
                <label className="text-sm font-semibold text-gray-700">{label}</label>
                <div className="relative mt-1.5">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        value={value}
                        onFocus={() => setActiveField(label)}
                        onChange={(e) => {
                            setValue(e.target.value);
                            setActiveField(label);
                        }}
                        placeholder={`Enter ${label.toLowerCase()} city`}
                        className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-[#0B3F38]"
                    />
                </div>

                {activeField === label && value && filteredCities.length > 0 && (
                    <div className="absolute w-full bg-white shadow-lg rounded-xl mt-1 max-h-40 overflow-y-auto z-50 border">
                        {filteredCities.map((item) => (
                            <button
                                type="button"
                                key={item._id}
                                onClick={() => {
                                    setValue(item.City);
                                    setActiveField("");
                                }}
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            >
                                {item.City}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="w-full max-w-5xl mx-auto px-4 -mt-12 relative z-20">
            <form
                onSubmit={handleSearch}
                className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-end gap-5"
            >
                {renderCityInput("From", origin, setOrigin)}
                {renderCityInput("To", destination, setDestination)}

                <button
                    type="submit"
                    className="w-full md:w-auto bg-[#0B3F38] hover:bg-[#135145] text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                    <Search size={18} />
                    Search Buses
                </button>
            </form>
        </div>
    );
}

export default SearchCard;
