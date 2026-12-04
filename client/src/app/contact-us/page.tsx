import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import ContactSecretariat from './components/ContactSecretariat'
import ContactVisit from './components/ContactVisit'
import ContactHero from './components/ContactHero'
import ContactMap from './components/ContactMap'
import ContactChannels from './components/ContactChannels'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <ContactSecretariat />
      <ContactVisit />
      <ContactHero />
      <ContactMap />
      <ContactChannels />
    </div>
    </SmoothScroll>
  )
}

export default page
