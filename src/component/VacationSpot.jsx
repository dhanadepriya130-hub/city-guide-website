import React from 'react'
import img31 from "../assets/Slider/img31.jpg"
import img32 from "../assets/Slider/img32.jpg"
import img10 from "../assets/Slider/img10.jpg"

import { RiArrowDropRightLine } from "react-icons/ri";
import { MdOutlineStar } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { PiCreditCardLight } from "react-icons/pi";

const spots = [
    {
        name: "Pine Cottage",
        image: img31,
        rating: "4.9",
        reviews: "135",
        price: "$$$",
        distance: "0.8 km from center",
    },
    {
        name: "Big Tree Cottage",
        image: img10,
        rating: "4.5",
        reviews: "73",
        price: "$$",
        distance: "2.4 km from center",
    },
    {
        name: "Crystal Studio Apartment",
        image: img32,
        rating: "4.7",
        reviews: "88",
        price: "$$",
        distance: "1.3 km from center",
    },
];


const VacationSpot = () => {
    return (
        <section className="w-full px-5 py-8 sm:px-8 lg:px-12">

            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-black-600 sm:text-4xl">
                    Popular vacation spots
                </h2>

                <button className="text-xl flex item-center text-black-600 hover:text-black-600">
                    View all <span className='flex item-center'><RiArrowDropRightLine className="h-7 w-7" /></span>
                </button>
            </div>


            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {spots.map((spot) => (
                    <div key={spot.name} className="min-w-0 cursor-pointer">
                        <div className="overflow-hidden rounded-xl">
                            <img
                                src={spot.image}
                                alt={spot.name}
                                className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-56 lg:h-64"
                            />
                        </div>

                        <h3 className="mt-3  font-medium text-gray-800 sm:text-2xl">
                            {spot.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text- text-gray-500">
                            <span className='flex item-center'>
                                <span className="text-orange-400 "><MdOutlineStar className='w-5 h-5' /></span>{" "}
                                {spot.rating} ({spot.reviews})
                            </span>

                            <span className='flex item-center'><PiCreditCardLight  className='w-5 h-5'/> {spot.price}</span>

                            <span className='flex item-center'><IoLocationOutline  className='w-5 h-5'/> {spot.distance}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>

    )
}

export default VacationSpot