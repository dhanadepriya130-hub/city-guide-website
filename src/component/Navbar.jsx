import React from 'react'

import { RiSearchAi2Line } from "react-icons/ri";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiUser } from "react-icons/ci";
import { BsBrightnessHigh } from "react-icons/bs";

const Navbar = () => {
  return (
    <div  className='w-full fixed top-0 z-50 backdrop-blur-2xl'>
        <div className='flex item-center justify-between gap-4 px-3  sm:px-5 lg:px-12 py-3'>
            <div>
                <span className='text-3xl font-bold text-dark'>  Finder </span>
            </div> 

            <div className='hidden md:flex items-center space-x-3 lg:space-x-6 text-dark/80 font-semibold'>
            
            <a href='#' className='flex item-center gap-2'>Home  <snap ><RiArrowDropDownLine  className="h-7 w-7"/></snap></a>
            <a href='#' className='flex item-center'>Listing <snap ><RiArrowDropDownLine  className="h-7 w-7"/></snap></a>
            <a href='#' className='flex item-center'>Account <snap><RiArrowDropDownLine  className="h-7 w-7"/></snap></a>
            <a href='#' className='flex item-center'>Page <snap ><RiArrowDropDownLine  className="h-7 w-7"/></snap></a>
            <a href='#' className='flex item-center'>Docs</a>
            <a href='#' className='flex item-center'>Component</a>
            </div>

            <div className='flex space-x-6 -mt-px text-xl'> <BsBrightnessHigh />  <CiUser /></div>

            <div className='px-3 py-2 lg:px-6 lg:py-3 whitespace-nowrap text-sm bg-red-600 rounded-3xl text-white font-semibold transition hover:bg-red-600' >
                <button>+ Add Business</button>
            </div>
        </div>

    </div>
  )
}

export default Navbar