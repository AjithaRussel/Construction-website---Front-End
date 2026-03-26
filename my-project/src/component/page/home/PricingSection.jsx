import React from 'react'
import { FaPlus } from "react-icons/fa";
import { TiTick } from "react-icons/ti";


const PricingSection = () => {
  return (
    <>
    <div className="px-6 py-6 md:px-10 md:py-10">

      <h1 className="text-blue-950 md:text-4xl text-2xl font-bold">
        PRICING PLAN
      </h1>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-10  lg:grid-cols-3   py-5 ">

        <div className="border-4 border-gray-100  flex flex-col items-center py-10 hover:bg-blue-900 hover:text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
          <h2 className="text-blue-950 font-bold text-xl">Personal</h2>

          <p className="text-5xl font-bold ">
            17 <sup className="text-3xl">$</sup>
            <span className="text-xs">MONTHLY</span>
          </p>
          <br />
          <ul className="space-y-3 text-left ">
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Web Optimized
            </li>

            <li className="flex items-center gap-2">
              <TiTick className="" />
              Free Server Domain
            </li>

            <li className="flex items-center gap-2">
              <TiTick className="" />
              Mobile Optimized
            </li>

            <li className="flex items-center gap-2">
              <TiTick className="" />
              Outstanding Support
            </li>
          </ul><br />
          <button className="bg-orange-500 hover:bg-orange-600 text-white h-10 w-25 rounded font-medium">
               Purchase
          </button>
        </div>

        <div className="border-4 border-gray-100  flex flex-col items-center py-10 hover:bg-blue-900 hover:text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
          <h2 className="text-blue-950 font-bold text-xl">Professional</h2>

          <p className="text-5xl font-bold ">
            27 <sup className="text-3xl">$</sup>
            <span className="text-xs">MONTHLY</span>
          </p>
          <br />
          <ul className="space-y-3 text-left ">
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Web Optimized
            </li>
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Free Server Domain
            </li>
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Mobile Optimized
            </li>
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Outstanding Support
            </li>
          </ul><br />
          <button className="bg-orange-500 hover:bg-orange-600 text-white h-10 w-25 rounded font-medium">
               Purchase
          </button>
        </div>

      
        <div className="border-4 border-gray-100  flex flex-col items-center py-10 hover:bg-blue-900 hover:text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
          <h2 className="text-blue-950 font-bold text-xl ">Business</h2>

          <p className="text-5xl font-bold ">
            37 <sup className="text-3xl">$</sup>
            <span className="text-xs">MONTHLY</span>
          </p>
          <br />
          <ul className="space-y-3 text-left">
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Web Optimized
            </li>
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Free Server Domain
            </li>
            <li className="flex items-center gap-2">
              <TiTick className="" />
              Mobile Optimized
            </li>
            <li className="flex items-center gap-2 ">
              <TiTick className="" />
              Outstanding Support
            </li>
          </ul><br />
          <button className="bg-orange-500 hover:bg-orange-600 text-white h-10 w-25 rounded font-medium">
               Purchase
          </button>
        </div>

      </div>
    </div>

    </>
  )
}

export default PricingSection