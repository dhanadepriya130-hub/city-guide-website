import React from 'react'
import img22 from "../assets/Slider/img22.png";
import img2 from "../assets/Slider/img2.png";
import img29 from "../assets/Slider/img29.png";

import img6 from "../assets/Slider/img6.jpg";
import img14 from "../assets/Slider/img14.jpg";
import img19 from "../assets/Slider/img19.jpg";
import photographer from "../assets/Slider/photographer.png";


import { CiLocationOn } from "react-icons/ci";
import { PiCreditCardLight } from "react-icons/pi";
import { MdOutlineStar } from "react-icons/md";
import { RiArrowDropRightLine } from "react-icons/ri";

const restaurants = [
    {
        name: "Sbarro",
        image: img22,
        rating: "4.8",
        price: "$60",
        distance: "5.7 km"
    },
    {
        name: "Mado",
        image: img2,
        rating: "4.7",
        price: "$50",
        distance: "2.5 km"
    },
    {
        name: "TacoTime",
        image: img29,
        rating: "4.6",
        price: "$25",
        distance: "4.8 km"
    },
];

const places = [
    {
        name: "Sagrada Familia",
        rating: "4.8",
        price: "$30",
        distance: "0.5 km",
        image: img6,
    },
    {
        name: "Park Güell",
        rating: "4.9",
        price: "$15",
        distance: "0.7 km",
        image: img14,
    },
    {
        name: "Camp Nou Tour",
        rating: "4.7",
        price: "$40",
        distance: "5.2 km",
        image: img19,
    },
];

const BestofBarcelona = () => {
    return (
        <section className="min-h-screen bg-white px-5 py-8 md:px-10 lg:px-14">

            <div className="mb-10 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-800 md:text-4xl">
                    Best of Barcelona
                </h1>

                <button className="text-xl flex item-center text-black-600 hover:text-black-600">
                    View all <span className='flex item-center'><RiArrowDropRightLine className="h-7 w-7" /></span>
                </button>
            </div>


            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">


                <div className="lg:col-span-4">
                    <h2 className="mb-8 border-b border-gray-200 pb-5 text-xl font-medium text-gray-700">
                        Top restaurants
                    </h2>

                    <div className="space-y-7">
                        {restaurants.map((item, index) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-5 rounded-xl p-2 transition hover:bg-gray-50"
                            >
                                <div className="overflow-hidden rounded-xl">
                                    <img
                                        src={item.image}

                                        className="h-10 w-full object-cover transition-transform duration-100 sm:h-13 lg:h-15"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-medium text-gray-800">
                                        {item.name}
                                    </h3>

                                    <p className="mt-2 text-sm text-gray-500">
                                        <span className="text-amber-500"><MdOutlineStar /></span>
                                        {item.rating}
                                        <span className="ml-3 text-gray-400">
                                            ({120 + index * 35})
                                        </span>
                                    </p>

                                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                                        <span>
                                            <PiCreditCardLight />{item.price}
                                        </span>

                                        <span>
                                            <CiLocationOn /> {item.distance} from center
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

               
                <div className="lg:col-span-4">
                    <h2 className="mb-8 border-b border-gray-200 pb-5 text-xl font-medium text-gray-700">
                        Places to visit
                    </h2>

                    <div className="space-y-6">
                        {places.map((place, index) => (
                            <div
                                key={place.name}
                                className="flex items-center gap-4 rounded-xl p-2 transition hover:bg-gray-210">
                                <img
                                    src={place.image}
                                    alt={place.name}
                                    className="h-20 w-28 shrink-0 rounded-lg object-cover"
                                />

                                <div className="min-w-0">
                                    <h3 className="font-medium text-gray-800">
                                        {place.name}
                                    </h3>

                                    <p className="mt-2 text-sm text-gray-500">
                                        <span className="text-amber-500"><MdOutlineStar /></span>
                                        {place.rating}
                                        <span className="ml-3 text-gray-400">
                                            ({120 + index * 35})
                                        </span>
                                    </p>

                                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                                        <span>
                                            <PiCreditCardLight />{place.price}
                                        </span>

                                        <span>
                                            <CiLocationOn /> {place.distance} from center
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="hidden items-center justify-center lg:col-span-4 lg:flex">
                    <img
                        src={photographer}
                        alt="Traveler"
                        className="h-[420px] w-full max-w-sm rounded-2xl object-cover"
                    />
                </div>

            </div>
        </section>
    )
}

export default BestofBarcelona