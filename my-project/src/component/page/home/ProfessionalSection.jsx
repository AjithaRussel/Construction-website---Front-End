import React from 'react'

const ProfessionalSection = () => {
  return (
    <>
    

     <section className="bg-blue-950 px-6 py-10 md:px-10 md:py-10">
       <div>
        <h1 className='md:text-4xl text-2xl text-white font-bold'>PROFESSIONALS</h1><br /><br />
         <div className="grid md:grid-cols-4 items-center gap-4">
           <div className="flex flex-col gap-6  justify-center items-center">
             <img src="/men1.png"  className="w-70 h-70 "/>
              <p className='text-white'>CREATIVE DIRECTOR</p>
            </div>

           <div className="flex flex-col gap-6 justify-center items-center">
             <img src="/women1.png"  className="w-70 h-70 "/>
                <p className='text-white'>CHIEF EXECUTIVE OFFICER</p>
            </div>

           <div className="flex flex-col gap-6 justify-center items-center">
             <img src="/men2.png"  className="w-70 h-70"/>
                <p className='text-white'>ARCHITECT </p>
            </div>

           <div className="flex flex-col gap-6 justify-center items-center">
             <img src="/women2.png"  className="w-70 h-70"/>
                <p className='text-white '>ACCOUNT MANAGER</p>
            </div>
           

         </div>
        </div>
    </section>
    </>
  )
}

export default ProfessionalSection