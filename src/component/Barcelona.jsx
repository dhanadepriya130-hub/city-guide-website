import React from 'react'
import img17 from "../assets/Slider/img17.jpg"

import { RiArrowDropRightLine } from "react-icons/ri";
import { IoStarSharp } from "react-icons/io5";
import { PiCreditCardLight } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";

const Barcelona = () => {
    return (
        <section className="w-full bg-white px-4 py-8 md:px-10 lg:px-16">
            <h2 className="mb-8 text-4xl font-semibold text-gray-800">
                What's new in Barcelona
            </h2>

            <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">

          
                <div className="w-full md:w-1/2">
                    <img
                        src={img17 }
                        alt="Virtual reality experience"
                        className="h-64 w-full rounded-lg object-cover sm:h-80 md:h-[420px]"
                    />
                </div>

                
                <div className="w-full md:w-1/2">



                    <h1 className="mb-5 text-3xl  md:text-3xl">
                        VRFun Virtual Reality Park
                    </h1>

                  
                    <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            <IoStarSharp size={16} className="fill-orange-400 text-orange-400" />
                            4.9
                        </span>

                        <span className="flex items-center gap-1">
                            <PiCreditCardLight size={16} />
                            525
                        </span>

                        <span className="flex items-center gap-1">
                            <IoLocationOutline  size={16} />
                            2.1 km from center
                        </span>
                    </div>

                  
                    <p className="mb-8 text-lg leading-7 text-gray-500 md:text-base">
                        VRFun on International Drive is an immersive virtual reality
                        park offering cutting-edge VR experiences for all ages.
                        Guests can engage in thrilling multiplayer games, virtual
                        roller coasters, and interactive adventures in a high-tech
                        environment, making it a top attraction for tourists and
                        family entertainment.
                    </p>

                   
                    <button className="flex items-center gap-2 rounded-full bg-red-500 px-7 py-4 font-semibold text-white transition hover:bg-pink-600">
                        View more
                        <RiArrowDropRightLine size={24} />
                    </button>

                </div>
            </div>
        </section>

    )
}

export default Barcelona