import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import AboutIntro from './components/AboutIntro'
import AboutJourney from './components/AboutJourney'
import AboutLearnability from './components/AboutLearnability'
import AboutPrinciples from './components/AboutPrinciples'
// import AboutFrontier from './components/AboutFrontier'
// import AboutPrincipal from './components/AboutPrincipal'
import AboutPledge from './components/AboutPledge'
import CoreValues from './components/CoreValues'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <AboutIntro />
      <AboutJourney />
      <AboutLearnability />
      <AboutPrinciples />
      <CoreValues/>
      {/* <AboutFrontier /> */}
      {/* <AboutPrincipal /> */}
      <AboutPledge />
    </div>
    </SmoothScroll>
  )
}

export default page
