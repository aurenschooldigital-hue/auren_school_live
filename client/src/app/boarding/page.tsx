import SmoothScroll from '@/components/ui/SmoothScroll'
import React from 'react'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Spaces from './components/Spaces'
import Everyday from './components/Everyday'
import Evening from './components/Evening'
import Parents from './components/Parents'
import Faqs from './components/Faqs'

const page = () => {
  return (
    <SmoothScroll>
    <div>
      <Hero />
      <Philosophy />
      <Spaces />
      <Everyday />
      <Evening />
      <Parents />
      <Faqs />
    </div>
    </SmoothScroll>
  )
}

export default page
