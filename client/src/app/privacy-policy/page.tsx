import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import PrivacyHero from './components/PrivacyHero'
import PrivacyContent from './components/PrivacyContent'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <PrivacyHero />
      <PrivacyContent />
    </div>
    </SmoothScroll>
  )
}

export default page
