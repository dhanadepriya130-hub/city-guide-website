import React from 'react'
import img2 from "../assets/Slider/img2.png";
import img8 from "../assets/Slider/img8.png";
import img22 from "../assets/Slider/img22.png";
import img23 from "../assets/Slider/img23.png";
import img25 from "../assets/Slider/img25.png";
import img26 from "../assets/Slider/img26.png";
import img28 from "../assets/Slider/img28.png";
import img29 from "../assets/Slider/img29.png";
import img30 from "../assets/Slider/img30.png";

import { CiLocationOn } from "react-icons/ci";
import { PiCreditCardLight } from "react-icons/pi";
import { MdOutlineStar } from "react-icons/md";
import { RiArrowDropRightLine } from "react-icons/ri";



const restaurants = [
    {
        name: "Mado",
        image: img2,
        rating: "4.7 (113)",
        price: "$50",
        distance: "2.5 km",
    },
    {
        name: "Hard Rock Cafe",
        image: img8,
        rating: "3.9 (18)",    
        price: "$45",
        distance: "6.2 km",
    },
    {
        name: "Sbarro",
        image: img22,
        rating: "4.8 (127)" ,
       
        price: "$60",
        distance: "5.7 km",
    },
    {
        name: "McDonald's",
        image: img23,
        rating: "4.9 (836)",
        price: "$25",
        distance: "1.4 km",
    },
    {
        name: "Taco Bell",
        image: img25,
        rating: "4.2 (73)",
        price: "$20",
        distance: "2.2 km",
    },
    {
        name: "El Pollo Loco",
        image: img26,
        rating: "4.4 (275)",
        price: "$35",
        distance: "2.3 km",
    },
    {
        name: "Jack Restaurant",
        image: img28,
        rating: "4.9 (48)",
        price: "$50",
        distance: "1.3 km",
    },
    {
        name: "TacoTime",
        image: img29,
        rating: "4.6 (121)",
        price: "$25",
        distance: "4.8 km",
    },
    {
        name: "Domino's Pizza",
        image: img30,
        rating: "4.5 (141)",
        price: "$30",
        distance: "1.7 km",
    },
];

const EatSection = () => {
    return (
        <section className="w-full bg-white px-5 py-8 sm:px-8 lg:px-12">

            <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-gray-800 sm:text-3xl">
                    Where to eat
                </h2>

                <button className="text-xl flex item-center text-black-600 hover:text-black-600">
                    View all <span className='flex item-center'><RiArrowDropRightLine className="h-7 w-7" /></span>
                </button>
            </div>


            <div
                id="restaurants"
                className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                {restaurants.map((restaurant) => (
                    <div
                        key={restaurant.name}
                        className="flex min-w-0 items-center gap-4">

                        <div className="overflow-hidden rounded-xl">
                            <img
                                src={restaurant.image}
                                
                                className="h-10 w-full object-cover transition-transform duration-100 sm:h-13 lg:h-15"
                            />
                        </div>

                        <div className="min-w-0">
                            <h3 className="truncate text-xl font-semibold text-gray-700 sm:lg">
                                {restaurant.name}
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                <span className="text-orange-700 flex item-center">< MdOutlineStar /></span>
                                {restaurant.rating}
                                
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                                <span>
                                    <PiCreditCardLight />{restaurant.price}
                                </span>

                                <span>
                                    <CiLocationOn /> {restaurant.distance} from center
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default EatSection