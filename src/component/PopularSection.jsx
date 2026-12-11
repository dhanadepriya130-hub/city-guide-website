import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineStar } from "react-icons/md";
import { RiArrowDropRightLine } from "react-icons/ri";

import img7 from "../assets/Slider/img7.jpg";
import img15 from "../assets/Slider/img15.jpg";
import img20 from "../assets/Slider/img20.jpg";
import img27 from "../assets/Slider/img27.jpg";

const activities = [
  {
    image:img7,
    title: "Barcelona National Zoo",
    description:
      "Discover fascinating animals and a fun-filled adventure for the whole family.",
    rating: "4.6",
    reviews: "17523",
    distance: "3.2 km",
    price: "$20",
  },
  {
    image:img15,
    title: "Mountain Lake Tour",
    description:
      "Enjoy breathtaking views, fresh air, and a peaceful escape into the wilderness.",
    rating: "4.5",
    reviews: "1214",
    distance: "13 km",
    price: "$60",
  },
  {
    image: img20,
    title: "Jeep Tour with 4×4 Club",
    description:
      "Explore the wild side of Barcelona in our reliable off-road 4×4 vehicle!",
    rating: "4.7",
    reviews: "185",
    distance: "9.8 km",
    price: "$130",
  },
  {
    image:img27,
    title: "Art & Design Museum",
    description:
      "Europe's most extensive collection of modern and contemporary art.",
    rating: "4.9",
    reviews: "2078",
    distance: "1.4 km",
    price: "$15",
  },
];

const PopularSection = () => {
  return (
    <section className="w-full bg-white px-5 py-8 sm:px-8 lg:px-12">
      {/* Heading */}
      <div className="mb-7 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
          Popular activities
        </h2>

        <button className="text-xl flex item-center text-black-600 hover:text-black-600">
          View all <span className='flex item-center'><RiArrowDropRightLine className="h-7 w-7" /></span>
        </button>
      </div>

      {/* Activity Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((activity, index) => (
          <div key={index} className="min-w-0 overflow-hidden hover:scale-105">
            <img
              src={activity.image}
              alt={activity.title}
              className="h-48 w-full rounded-md object-cover sm:h-44 lg:h-48"
            />

            <div className="px-1 pt-4">
              <p className="mb-3 text-xs font-medium text-gray-500">
                Entertainment
              </p>

              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                {activity.title}
              </h3>

              <p className="mb-3 text-base leading-5 text-gray-500">
                {activity.description}
              </p>

              
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500">
                <span className="whitespace-nowrap">
                  <span className="text-orange-500 text-lg"><MdOutlineStar /></span>
                  {activity.rating}
                  <span>({activity.reviews})</span>
                </span>

                <span className="whitespace-nowrap">
                  <span className="text-black-400 text-lg"><CiLocationOn /></span>
                  {activity.distance} from center
                </span>
              </div>

              <p className="text-base font-semibold text-gray-800">
                {activity.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PopularSection