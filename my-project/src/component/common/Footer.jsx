import React from 'react'
import { CiClock2 } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { CiPhone } from "react-icons/ci";
import { FaAt } from "react-icons/fa";
import { MdCopyright } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa6";
import { FaPinterestP } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaChrome } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="bg-indigo-950 text-gray-200 px-6 py-10 md:px-10 md:py-10">

      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        <div>
          <h1 className="text-lg md:text-xl font-bold">
            Build with Wilmër
          </h1>
          <br />
          <p className="text-sm">
            Get wilmer and discover <br />
            streamlined website construction <br />
              today! Powerful elements, tons of <br />
              flexible layouts and more inside.
          </p>
          <br />
          <p className="flex gap-4 text-sm">
            <CiClock2 className='text-xl' />
            <span>
              Mon - Sat 8.00 - 17.30 <br />
              Sunday - CLOSED
            </span>
          </p>
        </div>

        <div>
          <h1 className="text-lg md:text-xl font-bold">
            Our Services
          </h1>
          <br />
          <ul className="text-sm space-y-3">
            <li>Chemical Engineering Projects</li>
            <li>Mining Engineering Construction</li>
            <li>Engineering Welding</li>
            <li>Welding Engineering</li>
            <li>Space Program XYZ</li>
          </ul>
        </div>

        <div>
          <h1 className="text-lg md:text-xl font-bold ">
            Office in New York
          </h1>
          <br />
          <div className="space-y-4 text-sm">

            <p className="flex  gap-4">
              <IoLocationOutline className='text-xl'/>
              <span>
                7300 7398 Colonial Rd <br />
                Brooklyn, NY 11209
              </span>
            </p>

            <p className="flex gap-4">
              <CiPhone className='text-xl'/>
              <span>
                + (123) 1234-5678-9090 <br />
                + (123) 1234-5678-9090
              </span>
            </p>

            <p className="flex gap-4">
              <FaAt className='text-xl'/>
              <span>
                wilmer@qodeinteractive.com <br />
                wilmer@qodeinteractive.com
              </span>
            </p>

          </div>
        </div>
        
        <div>
          <h1 className="text-lg md:text-xl font-bold">
            Our Location
          </h1>
        </div>
      </div>
<br /><br />
      <div className="border-t border-gray-700">

        <div className="max-w-7xl mx-auto px-6 py-4 
        flex flex-col md:flex-row 
        items-center justify-between gap-4">
          <div className="bg-orange-500 text-white px-8 py-2 font-semibold">
            Wilmër
          </div>

          <p className="text-sm text-center flex ">
            <MdCopyright  className='text-xl'/>2019 Qode Interactive, All Rights Reserved
          </p>

          <div className="flex gap-6 text-lg">
            <span className="cursor-pointer hover:text-orange-500 text-xl"><FaFacebookF /></span>
            <span className="cursor-pointer hover:text-orange-500 text-xl"><FaPinterestP /></span>
            <span className="cursor-pointer hover:text-orange-500 text-xl"><FaTwitter /></span>
            <span className="cursor-pointer hover:text-orange-500 text-xl"><FaChrome /></span>
          </div>

        </div>
      </div>

    </div>

    
  )
}

export default Footer
