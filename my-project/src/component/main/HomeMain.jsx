import React from 'react'
import HeroSection from '../page/home/HeroSection'
import AboutSection from '../page/home/AboutSection'
import ServiceSection from '../page/home/ServiceSection'
import ProfessionalSection from '../page/home/ProfessionalSection'
import ProjectSection from '../page/home/ProjectSection'
import NewProjectSection from '../page/home/NewProjectSection'
import PricingSection from '../page/home/PricingSection'
const HomeMain = () => {
  return (
    <div>  

        <HeroSection/>
        <AboutSection/>
        <ServiceSection/>
        <ProfessionalSection/>
        <ProjectSection/>
        <NewProjectSection/>
        <PricingSection/> 
    </div>
  )
}

export default HomeMain