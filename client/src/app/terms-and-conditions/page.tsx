import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import TermsHero from './components/TermsHero'
import TermsOverview from './components/TermsOverview'
import TermsContent from './components/TermsContent'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <TermsHero />
      <TermsOverview />
      <TermsContent />
    </div>
    </SmoothScroll>
  )
}

export default page
