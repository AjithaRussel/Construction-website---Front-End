import React, { useState } from 'react'
import { IoReorderThree } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";


const Navbar = () => {
  const [isOpen,setIsOpen] =useState(false);
  return (
    <>
    <div className='w-full bg-blue-100 px-6 md:px-20 py-4'>
      <div className='flex justify-between items-center '>
        <div className='text-blue-950 text-2xl font-bold italic hover:text-orange-600'>
          Wilmër
        </div>
        <div className='hidden md:flex gap-10 text-blue-950'>
          <Link to='/'>Home</Link>
          <Link to='/pages'>Pages</Link>
          <Link to='/port'>Portfolio</Link>
          <Link to='/blog'>Blog</Link>
          <Link to='/shop'>Shop</Link>
          <Link to='/contact'>Contact</Link>
          </div>

          <div className='md:hidden text-2xl text-blue-950 cursor-pointer hover:text-orange-600'
            onClick={() => setIsOpen(!isOpen) }>
            {isOpen ? <FaTimes /> :<IoReorderThree /> }
          </div>
        </div>

        {isOpen && (
          <div className='flex flex-col gap-4 text-blue-950 md:hidden '><br />
            <Link to='/'>Home</Link>
            <Link to='/pages'>Pages</Link>
            <Link to='/portfolio'>Portfolio</Link>
            <Link to='/blog'>Blog</Link>
            <Link to='/shop'>Shop</Link>
            <Link to='/contact'>Contact</Link>
          </div>
        )}
    </div>
    </>
  )
}

export default Navbar