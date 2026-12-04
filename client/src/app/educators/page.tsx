import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import FacultyHero from './components/FacultyHero'
import FacultyRoles from './components/FacultyRoles'
import FacultyPedagogy from './components/FacultyPedagogy'
import FacultyCulture from './components/FacultyCulture'
import FacultyCta from './components/FacultyCta'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <FacultyHero />
      <FacultyRoles />
      <FacultyPedagogy />
      <FacultyCulture />
      <FacultyCta />
    </div>
    </SmoothScroll>
  )
}

export default page
