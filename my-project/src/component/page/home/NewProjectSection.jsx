import React from 'react'
import { FaPlus } from "react-icons/fa";


const NewProjectSection = () => {
  return (
    <>

    <div className="bg-gray-50 px-6 py-10 md:px-10 md:py-10">

  <h1 className="text-blue-950 md:text-4xl text-2xl font-bold">
    SERVICES
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-14">

    <div className="border-4 border-gray-100 border-b-orange-500  flex flex-col items-center justify-center text-center p-14">
      <p className="text-xs md:text-sm">EXPLORE THE FEATURES</p>
      <h2 className="text-blue-950 font-bold text-xl">
        General Contract
      </h2><br />
      <FaPlus className="" />
    </div>

    <div className="border-4 border-gray-100 border-b-orange-500  flex flex-col items-center justify-center text-center p-14">
      <p className="text-xs md:text-sm">EXPLORE THE FEATURES</p>
      <h2 className="text-blue-950 font-bold text-xl ">
        General Contract
      </h2><br />
      <FaPlus className="" />
    </div>

    <div className="border-4 border-gray-100 border-b-orange-500  flex flex-col items-center justify-center text-center p-14">
      <p className="text-xs md:text-sm">EXPLORE THE FEATURES</p>
      <h2 className="text-blue-950 font-bold text-xl">
        General Contract
      </h2><br />
      <FaPlus className="" />
    </div>

    <div className="border-4 border-gray-100 border-b-orange-500 flex flex-col items-center justify-center text-center p-14">
      <p className="text-xs md:text-sm">EXPLORE THE FEATURES</p>
      <h2 className="text-blue-950 font-bold text-xl ">
        General Contract
      </h2><br />
      <FaPlus className="" />
    </div>

  </div>

</div>


        
    </>
    
  )
}

export default NewProjectSection