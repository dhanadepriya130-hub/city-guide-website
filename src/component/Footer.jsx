import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { MdPhoneInTalk } from "react-icons/md";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-slate-900 via-blue-950 to-sky-700 text-white">
            <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-12">

             
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                  
                    <div>
                        <h2 className="mb-8 flex items-center gap-2 text-3xl font-bold">
                            
                            Finder
                        </h2>

                        <div className="space-y-5 text-sm font-medium sm:text-base">
                            <p className="flex items-center gap-2 break-all">
                                <span className="text-xl"><MdOutlineMail/></span>
                                contact@example.com
                            </p>

                            <p className="flex items-center gap-2">
                                <span className="text-xl"><MdPhoneInTalk /></span>
                                +1 50 537 53 082
                            </p>
                        </div>
                    </div>

                    
                    <div>
                        <h3 className="mb-7 text-xl font-bold">Quick links</h3>
                        <ul className="space-y-4 text-sm font-medium text-gray-200 sm:text-base">
                            <li><a href="#" className="hover:text-pink-300">Top cities</a></li>
                            <li><a href="#" className="hover:text-pink-300">Accommodation</a></li>
                            <li><a href="#" className="hover:text-pink-300">Cafes & restaurants</a></li>
                            <li><a href="#" className="hover:text-pink-300">Night clubs</a></li>
                            <li><a href="#" className="hover:text-pink-300">Events & meetups</a></li>
                            <li><a href="#" className="hover:text-pink-300">Beauty salons</a></li>
                            <li><a href="#" className="hover:text-pink-300">Pharmacies</a></li>
                        </ul>
                    </div>

                   
                    <div>
                        <h3 className="mb-7 text-xl font-bold">Profile</h3>
                        <ul className="space-y-4 text-sm font-medium text-gray-200 sm:text-base">
                            <li><a href="#" className="hover:text-pink-300">My account</a></li>
                            <li><a href="#" className="hover:text-pink-300">My listings</a></li>
                            <li><a href="#" className="hover:text-pink-300">Gift cards</a></li>
                            <li><a href="#" className="hover:text-pink-300">Help center</a></li>
                            <li><a href="#" className="hover:text-pink-300">Taxes & fees</a></li>
                            <li><a href="#" className="hover:text-pink-300">Privacy policy</a></li>
                        </ul>
                    </div>

                 
                    <div>
                        <h3 className="mb-7 text-xl font-bold">
                            Subscribe to our newsletter
                        </h3>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Thank you for subscribing!");
                            }}
                            className="space-y-4">
                            <div className="flex items-center gap-3 rounded-full border border-gray-400/50 px-4 py-3">
                                <span><MdOutlineMail /></span>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    required
                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-300" />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-full bg-gradient-to-r from-red-300 to-red-400 px-5 py-3 font-semibold text-white transition ">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-16 border-t border-white/30 pt-8">
                    <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">

                        <p className="text-center text-lg text-gray-300">
                            Need help?
                            <a href="#" className="ml-2 hover:text-pink-300">
                                Contact us
                            </a>
                        </p>

                        <div className="flex items-center gap-6 text-lg font-bold">
                            <a href="#" aria-label="Instagram" className="hover:text-pink-300"><FaInstagram /></a>
                            <a href="#" aria-label="Facebook" className="hover:text-pink-300"><FaFacebookF /></a>
                            <a href="#" aria-label="X" className="hover:text-pink-300"><FaXTwitter /></a>
                        </div>

                        <p className="text-center text-xs text-gray-200 sm:text-sm">
                            © All rights reserved. Made by Coderthemes
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer;