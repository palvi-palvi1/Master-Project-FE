
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search } from "lucide-react";

function SearchCard() {
    const [origin, setOrigin] = useState("");
    const [destination, setDestination] = useState("");
    const [cities, setCities] = useState([]);
    const [active, setActive] = useState("");

    useEffect(() => {
        fetch("http://localhost:3000/city")
            .then(res => res.json())
            .then(data => setCities(data))
            .catch(console.error);
    }, []);

    const suggestions = (value) =>
        cities.filter(city =>
            city.City.toLowerCase().startsWith(value.toLowerCase())
        );

    const cityInput = (label, value, setValue) => (
        <div className="flex-1 w-full relative">
            <label className="text-sm font-semibold text-gray-700">{label}</label>

            <div className="relative mt-1.5">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    value={value}
                    onFocus={() => setActive(label)}
                    onChange={e => {
                        setValue(e.target.value);
                        setActive(label);
                    }}
                    placeholder={`Enter ${label.toLowerCase()} city`}
                    className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-10 outline-none focus:border-[#0B3F38]"
                />
            </div>

            {active === label && value && (
                <div className="absolute w-full bg-white shadow-lg rounded-xl mt-1 max-h-40 overflow-y-auto z-50 border">
                    {suggestions(value).map(city => (
                        <button
                            type="button"
                            key={city._id}
                            onClick={() => {
                                setValue(city.City);
                                setActive("");
                            }}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                            {city.City}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className="w-full max-w-300 mx-auto px-4 -mt-13 relative z-20">
            <form
                onSubmit={e => e.preventDefault()}
                className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-end gap-5"
            >
                {cityInput("From", origin, setOrigin)}
                {cityInput("To", destination, setDestination)}

                <Link
                    to={`/bus-results/${encodeURIComponent(origin.trim())}/${encodeURIComponent(destination.trim())}`}
                    onClick={e => {
                        setActive("");
                        if (!origin.trim() || !destination.trim()) {
                            e.preventDefault();
                            alert("Please enter both cities.");
                        }
                    }}
                    className="w-full md:w-auto bg-[#0B3F38] hover:bg-[#135145] text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                    <Search size={18} />
                    Search Buses
                </Link>
            </form>
        </div>
    );
}

export default SearchCard;
