import React from "react";
import { Link } from "react-router-dom";
const HeroSection = () => {
  return (
    <div
      className="bg-no-repeat bg-center bg-cover h-[100vh] md:h-screen relative md:bg-fixed"
      style={{ backgroundImage: `url('/homebg1.jpg')` }}>
      
      <div className="absolute inset-0 bg-blue-900 opacity-70 "></div>
      <div className="relative z-10 h-full flex flex-col justify-center space-y-4 px-6 md:px-20 py-10 text-white">
        <p className=" text-xs md:text-sm">EXPLORE THE FEATURES</p>
        <p className="md:text-4xl text-2xl">AHEAD OF SCHEDULE</p>

        <p className="max-w-lg">
          survived not only five centuries, but also the leap into electronic
          typesetting, remaining essentially unchanged.
        </p>

        <div className="flex gap-5">
          <button className="bg-orange-500 hover:bg-orange-400 text-white h-10 w-30">
            Read More
          </button>
          <Link to="/contact">
          <button className="bg-blue-900 hover:bg-blue-800 text-white h-10 w-30">
             Contact Us
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;