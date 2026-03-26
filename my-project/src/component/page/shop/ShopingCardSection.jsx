import React, { useState } from 'react'
import { FaCartShopping } from "react-icons/fa6";

const ShopingCardSection = () => {

  const [cartCount, setCartCount] = useState(0)
  // const [showToast, setShowToast] = useState(false)

  const items = [
    { id: 1, img: "/woodhouse.png", title: "Wood House", price: "₹25,000" },
    { id: 2, img: "/dinning.png", title: "Dining Area", price: "₹18,000" },
    { id: 3, img: "/bridge.png", title: "Bridge Design", price: "₹30,000" },
    { id: 4, img: "/indoor.png", title: "Interior Design", price: "₹22,000" },
    { id: 5, img: "/shower.png", title: "Shower Setup", price: "₹12,000" },
    { id: 6, img: "/kitchen.png", title: "MODULAR KITCHEN", price:"₹42,000" },
    { id: 7, img: "/window.png", title: " GOOD SPACEABLE WINDOW",price:"₹10,000" },
    { id: 8, img: "/organizer.png", title: "KITCHEN ORGANIZER",price:"₹32,000" },
  ]

  const handleAddToCart = () => {
    setCartCount(cartCount + 1)
    // setShowToast(true)

    // setTimeout(() => {
    //   setShowToast(false)
    // }, 2000)
  }

  return (
    <section className="px-4 py-8 sm:px-6 md:px-10 md:py-10 relative">

      <div className="fixed top-4 right-4 bg-blue-900 text-white px-4 py-2 rounded-full shadow-lg z-50">
        <FaCartShopping /> {cartCount}
      </div>

      {/* 🔔 Toast */}
      {/* {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          Item added to cart!
        </div>
      )} */}

      <h1 className='text-2xl sm:text-3xl md:text-4xl text-blue-950 font-bold text-center italic'>
        SHOP NOW!
      </h1>
        <br />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        {items.map((item) => (

          <div 
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md
            transition-all duration-300
            active:scale-95 md:hover:scale-105 md:hover:shadow-2xl"
          >

            {/* Image */}
            <div className="overflow-hidden">
              <img 
                src={item.img} 
                alt={item.title}
                className="w-full h-48 sm:h-56 md:h-60 object-cover
                transition-transform duration-300
                active:scale-105 md:hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-2 text-center">

              <h2 className="text-lg font-semibold">
                {item.title}
              </h2>

              <p className="text-blue-900 font-bold text-lg">
                {item.price}
              </p>

              <button 
              className=' bg-orange-200 font-semibold hover:text-white py-2 rounded-lg
                transition-all duration-300
                active:scale-95 md:hover:bg-orange-500 text-black '>
                  BUY NOW
              </button>

              <button 
                onClick={handleAddToCart}
                className=" bg-blue-900 text-white hover:text-black font-semibold py-2 rounded-lg
                transition-all duration-300
                active:scale-95 md:hover:bg-blue-700"
              >
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>
    </section>
  )
}

export default ShopingCardSection




//card and pricing detaills
// import React from 'react'

// const ShopingCardSection = () => {

//   const items = [
//     { img: "/woodhouse.png", title: "Wood House", price: "₹25,000" },
//     { img: "/dinning.png", title: "Dining Area", price: "₹18,000" },
//     { img: "/bridge.png", title: "Bridge Design", price: "₹30,000" },
//     { img: "/indoor.png", title: "Interior Design", price: "₹22,000" },
//     { img: "/shower.png", title: "Shower Setup", price: "₹12,000" },
//     { img: "/kitchen.png", title: "MODULAR KITCHEN", price:"₹42,000" },
//     { img: "/window.png", title: " GOOD SPACEABLE WINDOW",price:"₹10,000" },
//     { img: "/organizer.png", title: "KITCHEN ORGANIZER",price:"₹32,000" },
//   ]

//   return (
//     <section className="px-4 py-8 sm:px-6 md:px-10 md:py-10">
      
//       <h1 className='text-2xl sm:text-3xl md:text-4xl text-blue-950 font-bold text-center italic'>
//         SHOP NOW!
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        
//         {items.map((item, index) => (

//           <div 
//             key={index}
//             className="bg-white rounded-2xl overflow-hidden shadow-md
//             transition-all duration-300
//             active:scale-95 md:hover:scale-105 md:hover:shadow-2xl"
//           >

//             {/* Image */}
//             <div className="overflow-hidden">
//               <img 
//                 src={item.img} 
//                 alt={item.title}
//                 className="w-full h-48 sm:h-56 md:h-60 object-cover
//                 transition-transform duration-300
//                 active:scale-105 md:hover:scale-110"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-4 flex flex-col gap-2">
              
//               <h2 className="text-lg font-semibold text-center">
//                 {item.title}
//               </h2>

//               <p className="text-blue-900 font-bold text-lg text-center">
//                 {item.price}
//               </p>

//               {/* Button */}
//               <button className="mt-2 bg-blue-900 text-white py-2 rounded-lg
//                 transition-all duration-300
//                 active:scale-95 md:hover:bg-blue-700">
//                 Add to Cart
//               </button>

//             </div>

//           </div>

//         ))}

//       </div>
//     </section>
//   )
// }

// export default ShopingCardSection



// import React from 'react'

// const ShopingCardSection = () => {

//   const items = [
//     { img: "/woodhouse.png", title: "High Quality Wood house" },
//     { img: "/dinning.png", title: "FAMILY DINNING AREA" },
//     { img: "/bridge.png", title: "HIGH QUALITY BRIDGE" },
//     { img: "/indoor.png", title: "INDOOR INTERIOR" },
//     { img: "/shower.png", title: "MORDERN SHOWER" },
//     { img: "/kitchen.png", title: "MODULAR KITCHEN" },
//     { img: "/window.png", title: " GOOD SPACEABLE WINDOW" },
//     { img: "/organizer.png", title: " MORDERN KITCHEN ORGANIZER" },
    
//   ]

//   return (
//     <section className="px-4 py-8 sm:px-6 md:px-10 md:py-10">
      
//       <h1 className='text-2xl sm:text-3xl md:text-4xl text-blue-950 font-bold text-center italic'>
//         SHOP NOW!
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 ">
        
//         {items.map((item, index) => (
          
//           <div 
//             key={index}
//             className="flex flex-col items-center gap-4 p-4 rounded-2xl bg-gray-50
//             transition-all duration-300 ease-in-out 
//             active:scale-95 md:hover:scale-105
//             md:hover:shadow-2xl"
//           >

//             {/* Image */}
//             <div className="overflow-hidden rounded-xl">
//               <img 
//                 src={item.img} 
//                 alt={item.title}
//                 className="w-full h-48 sm:h-56 md:h-60 object-cover
//                 transition-transform duration-300
//                 active:scale-105 md:hover:scale-110"
//               />
//             </div>

//             {/* Title */}
//             <p className='text-base sm:text-lg font-semibold italic text-center'>
//               {item.title}
//             </p>

//           </div>

//         ))}

//       </div>
//     </section>
  

    
//   )
// }

// export default ShopingCardSection



//only card//
// import React from 'react'

// const ShopingCardSection = () => {
//   return (
//     <>
//     <section className=" px-6 py-10 md:px-10 md:py-10">
//        <div>
//         <h1 className='md:text-4xl text-2xl text-blue-950 font-bold text-center italic'>SHOP NOW!</h1><br /><br />
//          <div className="grid md:grid-cols-4 items-center gap-4 space-y-6 cursor-pointer">
//            <div className="flex flex-col gap-6  justify-center items-center">
//              <img src="/woodhouse.png"  className="w-70 h-70 "/>
//               <p className='text-xl font-semibold italic'>High Quality Wood house</p>
//             </div>

//            <div className="flex flex-col gap-6 justify-center items-center">
//              <img src="/dinning.png"  className="w-70 h-70 "/>
//                 <p className='text-xl font-semibold italic'>FAMILY DINNING AREA</p>
//             </div>

//            <div className="flex flex-col gap-6 justify-center items-center">
//              <img src="/bridge.png"  className="w-70 h-70"/>
//                 <p className='text-xl font-semibold italic'>HIGH QUALITY BRIDGE </p>
//             </div>

//            <div className="flex flex-col gap-6 justify-center items-center">
//              <img src="/indoor.png"  className="w-70 h-70"/>
//                 <p className='text-xl font-semibold italic'> INDOOR INTERIOR</p>
//             </div>
           
//            <div className="flex flex-col gap-6 justify-center items-center ">
//              <img src="/shower.png"  className="w-70 h-70"/>
//                 <p className='text-xl font-semibold italic'> INDOOR INTERIOR</p>
//             </div>

//          </div>
//         </div>
//     </section>
//     </>

//   )
// }

// export default ShopingCardSection

//desktop transition only//
// import React from 'react'

// const ShopingCardSection = () => {
//   return (
//     <section className="px-6 py-10 md:px-10 md:py-10">
//       <div>
//         <h1 className='md:text-4xl text-2xl text-blue-950 font-bold text-center italic'>
//           SHOP NOW!
//         </h1>

//         <div className="grid md:grid-cols-4 gap-6 mt-10 cursor-pointer">
          
//           {/* Card */}
//           {[ 
//             { img: "/woodhouse.png", title: "High Quality Wood house" },
//             { img: "/dinning.png", title: "FAMILY DINNING AREA" },
//             { img: "/bridge.png", title: "HIGH QUALITY BRIDGE" },
//             { img: "/indoor.png", title: "INDOOR INTERIOR" },
//             { img: "/shower.png", title: "INDOOR INTERIOR" }
//           ].map((item, index) => (
            
//             <div 
//               key={index}
//               className="flex flex-col items-center gap-4 p-4 rounded-2xl 
//               transition-all duration-500 ease-in-out
//               hover:scale-105 hover:shadow-2xl hover:bg-white"
//             >
              
//               {/* Image */}
//               <div className="overflow-hidden rounded-xl">
//                 <img 
//                   src={item.img} 
//                   alt={item.title}
//                   className="w-60 h-60 object-cover 
//                   transition-transform duration-500 
//                   hover:scale-110"
//                 />
//               </div>

//               {/* Text */}
//               <p className='text-lg font-semibold italic text-center'>
//                 {item.title}
//               </p>

//             </div>
//           ))}

//         </div>
//       </div>
//     </section>
//   )
// }

// export default ShopingCardSection


