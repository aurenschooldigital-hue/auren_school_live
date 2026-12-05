import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import BeyondHero from './components/BeyondHero'
import BeyondWholeChild from './components/BeyondWholeChild'
import BeyondSports from './components/BeyondSports'
// import BeyondPerformingArts from './components/BeyondPerformingArts'
import BeyondAtelier from './components/BeyondAtelier'
import BeyondClubs from './components/BeyondClubs'
import BeyondCta from './components/BeyondCta'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <BeyondHero />
      <BeyondWholeChild />
      <BeyondSports />
      {/* <BeyondPerformingArts /> */}
      <BeyondAtelier />
      <BeyondClubs />
      <BeyondCta />
    </div>
    </SmoothScroll>
  )
}

export default page
