import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import AdmissionsWelcomeHero from './components/AdmissionsWelcomeHero'
import AdmissionsWelcome from './components/AdmissionsWelcome'
import AdmissionsProcess from './components/AdmissionsProcess'
import AdmissionsDocuments from './components/AdmissionsDocuments'
import AdmissionsReady from './components/AdmissionsReady'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <AdmissionsWelcomeHero />
      <AdmissionsWelcome />
      <AdmissionsProcess />
      <AdmissionsDocuments />
      <AdmissionsReady />
    </div>
    </SmoothScroll>
  )
}

export default page
