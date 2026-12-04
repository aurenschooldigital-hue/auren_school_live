import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import CareersHero from './components/CareersHero'
import CareersVacancies from './components/CareersVacancies'
import CareersPedagogy from './components/CareersPedagogy'
// import CareersTalentForm from './components/CareersTalentForm'
import CareersJoinCta from './components/CareersJoinCta'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <CareersHero />
      <CareersVacancies />
      <CareersPedagogy />
      {/* <CareersTalentForm /> */}
      <CareersJoinCta />
    </div>
    </SmoothScroll>
  )
}

export default page
