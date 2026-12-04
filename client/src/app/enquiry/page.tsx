import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import EnquiryHero from './components/EnquiryHero'
import EnquiryForm from './components/EnquiryForm'
import EnquirySteps from './components/EnquirySteps'
import EnquiryCta from './components/EnquiryCta'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <EnquiryHero />
      <EnquiryForm />
      <EnquirySteps />
      <EnquiryCta />
    </div>
    </SmoothScroll>
  )
}

export default page
