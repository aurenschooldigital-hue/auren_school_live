import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import AcademicsHero from './components/AcademicsHero'
import AcademicsHorizons from './components/AcademicsHorizons'
import AcademicsMethodology from './components/AcademicsMethodology'
// import AcademicsCurriculum from './components/AcademicsCurriculum'
import AcademicsAssessment from './components/AcademicsAssessment'
// import AcademicsFaculty from './components/AcademicsFaculty'
import AcademicsCta from './components/AcademicsCta'

const page = () => {
  return (
    <SmoothScroll >
    <div>
      <AcademicsHero />
      <AcademicsHorizons />
      <AcademicsMethodology />
      {/* <AcademicsCurriculum /> */}
      <AcademicsAssessment />
      {/* <AcademicsFaculty /> */}
      <AcademicsCta />
    </div>
    </SmoothScroll>
  )
}

export default page
