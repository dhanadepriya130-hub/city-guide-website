import React from 'react'
import img3 from "../assets/Slider/img3.jpg"
import img13 from "../assets/Slider/img13.jpg"
import img18 from "../assets/Slider/img18.jpg"

import { RiArrowDropRightLine } from "react-icons/ri";

const TopOffer = () => {
    return (
        <section className="w-full px-5 py-8 sm:px-8 lg:px-12">

            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-black-600 sm:text-4xl">
                    Top Offers
                </h2>

                <button className="text-xl flex item-center text-black-600 hover:text-black-600">
                    View all <span className='flex item-center'><RiArrowDropRightLine  className="h-7 w-7"/></span>
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="overflow-hidden rounded-xl">
                    <img
                        src={img3}

                        className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-56 lg:h-64"
                    />
                </div>
                
                 <div className="overflow-hidden rounded-xl">
                    <img
                        src={img13}

                        className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-56 lg:h-64"
                    />
                </div>

                 <div className="overflow-hidden rounded-xl">
                    <img
                        src={img18}

                        className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-56 lg:h-64"
                    />
                </div>
            </div>
        </section>
    )
}

export default TopOffer