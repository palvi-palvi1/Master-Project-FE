import { Link } from 'react-router-dom';
import {Mountain} from 'lucide-react'

const NavBar = () => {
    return (
        <nav className="w-full bg-white border-b border-gray-100 px-8 md:px-20 py-1 flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer">
                <Mountain className="w-10.5 h-7.75 text-[#0B3E37]" strokeWidth={2.5} />
                <span className="text-[15px] font-inter text-[#0F172A] tracking-tight">
                Himachal Bus Finder
            </span>
            </div>


            <div className="flex items-center space-x-8">
                <Link to="/" className="text-[15px] font-bold text-[#00000] hover:opacity-80 transition-opacity">
                    Home
                </Link>

                <Link to="/about" className="text-[15px] font-bold text-[#00000] hover:opacity-80 transition-opacity">
                    About
                </Link>
            </div>

        </nav>
    );
};

export default NavBar;
