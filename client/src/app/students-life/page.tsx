import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import StudentsLifeHero from './components/StudentsLifeHero'
import StudentsLifeTimetable from './components/StudentsLifeTimetable'
import StudentsLifeFoundations from './components/StudentsLifeFoundations'
import StudentsLifeCulture from './components/StudentsLifeCulture'
import StudentsLifeCta from './components/StudentsLifeCta'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <StudentsLifeHero />
      <StudentsLifeTimetable />
      <StudentsLifeFoundations />
      <StudentsLifeCulture />
      <StudentsLifeCta />
    </div>
    </SmoothScroll>
  )
}

export default page
