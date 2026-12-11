import React from 'react'
import { CiSearch } from "react-icons/ci";
import { TbCategory } from "react-icons/tb";
import img1 from "../assets/Slider/img1.jpg"


const Home = () => {
    return (

        <div className='hero-section relative min-h-screen overflow-hidden bg-white'>
            <div className='relativ  mx-auto flex min-h-screen max-w-5x1 flex-col item-center px-5 pt-20 text-center mt-26'>
                <h1 className='text-6xl font-bold text-black/600 '>Start exploring Barcelona</h1>
                <p className='mt-5 max-w-xl text-lg leading-6 text-gray-500  item-center mx-auto px-4'>Find great places to stay, eat, shop, or visit from our respected <br />
                    partners and local experts.</p>

                <div  className=''>
                    
                </div>


                <div className="mt-10 flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm sm:flex-row sm:items-center ml-80 text-2xl">

                    <div className=" flex w-full min-w-0 flex-1 items-center gap-3 rounded-lg border-2 border-gray-200 px-4 py-3 ">
                        <span className="text-2xl text-gray-500"><CiSearch /></span>
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="w-full bg-transparent text-xl outline-none "
                        />
                    </div>

                    <div className="flex w-full min-w-0 items-center gap-2 rounded-xl border-gray-100 px-4 py-3 sm:w-44 sm:shrink-0">
                        <span><TbCategory /></span>
                        <select className="w-full bg-transparent text-lg text-gray-500 outline-none">
                            <option value="">Category</option>
                        </select>
                    </div>

                    <button
                        type="button"
                        className="rounded-full bg-red-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-red-600" >
                        Search
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home