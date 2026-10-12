import React from "react";
import { Link } from "react-router-dom"

function Navbar() {
    return (
        <div className="w-full bg-white border-b border-gray-100 shadow-sm">

            <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">


                <Link to="/" className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="31" viewBox="0 0 42 31" fill="none">
                        <rect width="42" height="31" fill="white"/>
                        <path d="M14 3.875L21 14.2083L29.75 7.75L38.5 27.125H3.5L14 3.875Z" stroke="#0B3E37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>


                    <span className="text-xl font-bold text-gray-900 tracking-tight"> Himachal Bus Finder </span>

                </Link>


                <nav className="flex items-center gap-8">
                <Link to="/" className="text-sm font-bold text-gray-900 hover:text-[#0F3930] transition-colors">Home</Link>
                <Link to="/about" className="text-sm font-bold text-gray-900 hover:text-[#0f3930] transition-colors">About</Link>
                </nav>


            </div>
        </div>
    );
}
export default Navbar;
