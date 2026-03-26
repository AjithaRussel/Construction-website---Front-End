import React from 'react'
import { FaCompassDrafting } from "react-icons/fa6";
import { GiDrill } from "react-icons/gi";
import { FaToolbox } from "react-icons/fa";

const ServiceSection = () => {
  return (
    <>



<div className="flex md:flex-row flex-col md:justify-between  bg-orange-500 text-white gap-10 px-6 py-10 md:px-10 md:py-10">
  <div className="order-1 md:flex-col">
    <p><FaCompassDrafting  className='text-white text-6xl'/></p>
  </div>

  <div className="order-2 md:flex-col">
    <h1 className='text-2xl'> Efficient Building</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita ut nemo aliquam debitis incidunt natus dolores quod amet, eveniet fugit laboriosam provident quos itaque tempore praesentium maiores perferendis quo dignissimos?</p> 
  </div>

  <div className="order-3 ">
    <p><GiDrill  className='text-white text-6xl'/></p>
  </div>

  <div className="order-4 ">
    <h1 className='text-2xl'> Financial Results</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat accusamus beatae asperiores debitis qui! Odit aliquid maxime iste ab earum tempora quibusdam commodi culpa praesentium. Placeat corrupti ea corporis sit!</p> 
  </div>

  <div className="order-5 ">
    <p><FaToolbox  className='text-white text-6xl'/></p>
  </div>

  <div className="order-6 ">
    <h1 className='text-2xl'> General Contracting</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat accusamus beatae asperiores debitis qui! Odit aliquid maxime iste ab earum tempora quibusdam commodi culpa praesentium. Placeat corrupti ea corporis sit!</p> 
  </div>
</div>

    </>
  )
}

export default ServiceSection