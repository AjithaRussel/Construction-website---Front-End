import React from 'react'

const ProjectManagementSection = () => {
  return (
    <>
      <section className="relative bg-gray-100 overflow-hidden">
    
      <div className="absolute inset-0 opacity-20 bg-[url('/blueprint.png')] bg-cover bg-center"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
           <div className="text-center md:text-left">
            
            <p className="text-gray-500 text-sm ">
              EXPLORE THE FEATURES
            </p>
            <br />
            <h1 className="text-3xl md:text-5xl font-bold text-blue-900">
              Project management
            </h1>
            <br />
            <p className=" text-gray-600 text-sm md:text-base max-w-lg">
              Vel illum dolore eu feugiat nulla facilisis at vero eros et accu qui blandit
              praesent luptatum zzril delenit augue dolore eu. Autem vel eum iriure dolor
              in hendrerit in vulputate velit esse molestie consequat.
            </p>

            <button className=" bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium transition duration-300">
              Read More
            </button>
          </div>
          
          <div className="flex justify-center md:justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-lg max-w-md">
              <img
                src="/const.png"  
                alt="project"
                className="rounded-xl w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
    </>

  )
}

export default ProjectManagementSection