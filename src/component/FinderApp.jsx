import React from 'react'
import { FaGooglePlay } from "react-icons/fa";
import { FaApple } from "react-icons/fa";

import mobileapp from "../assets/Slider/mobileapp.png";

const FinderApp = () => {
    return (
        <section className="w-full bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 bg-gray-100 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-8">

                    {/* Left Content */}
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Download Finder App
                        </h2>

                        <p className="text-gray-500 text-base leading-7">
                            Discover all your travel essentials and more
                            with ease in the Finder app!
                        </p>
                    </div>

                    {/* App Store Buttons */}
                    <div className="flex flex-wrap justify-center items-center gap-4">
                        <a
                            href="#"
                            className="flex items-center gap-2 bg-black text-white
          px-4 py-3 rounded-lg hover:bg-gray-800 transition">
                            <span className="text-2xl"><FaApple /></span>
                            <span className="font-semibold text-sm">App Store</span>
                        </a>

                        <a
                            href="#"
                            className="flex items-center gap-2 bg-black text-white
          px-4 py-3 rounded-lg hover:bg-gray-800 transition">
                            <span className="text-xl"><FaGooglePlay /></span>
                            <span className="font-semibold text-sm">Google Play</span>
                        </a>
                    </div>

                    <div className="hidden lg:flex justify-center items-center h-48 overflow-hidden">
                        <img
                            src={mobileapp}
                            alt="Finder mobile app"
                            className="w-64 h-full object-contain -translate-y-8 "
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default FinderApp