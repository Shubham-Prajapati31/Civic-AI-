import AboutSection from '@/Components/AboutSection'
import ChatBot from '@/Components/ChatBot/ChatBot'
import FeaturesSection from '@/Components/FeaturesSection'
import Footer from '@/Components/Footer'
import HeroSection from '@/Components/HeroSection'
import Navbar from '@/Components/Navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <Footer />
    </div>
  )
}

export default page