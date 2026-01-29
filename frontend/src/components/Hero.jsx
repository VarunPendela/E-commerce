// src/components/Hero.jsx
import React from 'react'
import { assets } from '../assets/assets/admin_assets/assets.js'

const Hero = () => {
  return (
    <div className="my-6">
      <div className="flex flex-col sm:flex-row border border-gray-400">
        {/* Left Section */}
        <div className="flex-1 p-8 flex flex-col justify-center items-start">
          <div className="text-[#414141]">
            <div className="flex items-center gap-2">
              <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
              <p className="font-medium text-sm md:text-base">
                Our BestSellers
              </p>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold my-4">
              Discover the Perfect Blend of Style and Comfort
            </h1>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
              <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <img
          className="w-full sm:w-1/2 object-cover"
          src={assets.hero_img}
          alt="hero"
        />
      </div>
    </div>
  )
}

export default Hero
