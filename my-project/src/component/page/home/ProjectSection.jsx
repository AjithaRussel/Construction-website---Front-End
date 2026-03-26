import React,{useState} from 'react'
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData =[
  {
    question: "Project Planning",
    answer:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.",
  },
  {
    question: "General Contracting",
    answer:"We manage all construction phases including planning, execution, and delivery.",
  },
  {
    question:"Refurbishment",
    answer:"Refurbishment includes upgrading and improving existing structures with modern solutions.",
  },
  {
    question:"Interior Design",
    answer:"Interior design focuses on aesthetics and functionality of indoor spaces.",
  },
];

const ProjectSection = () => {
  const[activeIndex, setActiveIndex]=useState();

  const toggleFAQ = (index) =>{
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <>
    <div className='grid md:grid-cols-3 gap-3 px-6 py-10  md:px-10 md:py-12'>
      <div>
        <img src="/women1.png" className='w-full h-auto rounded-xl' alt="" />
      </div>

      <div className=''>
        {faqData.map((item,index) =>(
          <div key={index} className='pb-3 cursor-pointer ' onClick={() =>toggleFAQ(index)}>
            <div className='flex justify-between items-center'>
              <h2 className='text-lg md:text-xl font-bold bext-blue-950'>
                {item.question}
              </h2>
              {activeIndex === index ? (
                <FaMinus className="text-blue-950 hover:text-orange-500" />
              ):(
                <FaPlus className="text-blue-950 " />
              )}
            </div>

            {activeIndex === index && (
              <p className='text-gray-700 transition-all duration-300 '>{item.answer}</p>
            )}

          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default ProjectSection