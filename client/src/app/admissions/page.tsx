import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import AdmissionsHero from './components/AdmissionsHero'
import AdmissionsTransparency from './components/AdmissionsTransparency'
import AdmissionsGrades from './components/AdmissionsGrades'
import AdmissionsJourney from './components/AdmissionsJourney'
import AdmissionsFaq from './components/AdmissionsFaq'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <AdmissionsHero />
      <AdmissionsTransparency />
      <AdmissionsGrades />
      <AdmissionsJourney />
      <AdmissionsFaq />
    </div>
    </SmoothScroll>
  )
}

export default page
