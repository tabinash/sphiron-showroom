import React from 'react'
import ServicesSection from './_hompage/ServiceSection'
import HeroSection from './_hompage/HeroSection'
import EliminateITChallengesSection from './_hompage/Intos'
// import WhyChooseUsSection from './_hompage/WhyChooseUsSection'
import TestimonialsSection from './_hompage/TestimonialsSection'
import FAQ from './_hompage/FAQ'
import Abs from "./_hompage/abs"
import PremiumQuoteSection from './_hompage/PremiumQuoteSection '
import HowWeWorkSection from './_hompage/HowWeWorkSection'
const page = () => {
  return (
    <div>
      <HeroSection />
      <Abs />
      <EliminateITChallengesSection />
      <HowWeWorkSection />
      <PremiumQuoteSection />
      {/* <WhyChooseUsSection /> */}
      <FAQ />
      <TestimonialsSection />
      <ServicesSection />
      {/* <NewsInsightsSection /> */}
      {/* Add any additional sections here */}
    </div>
  )
}

export default page