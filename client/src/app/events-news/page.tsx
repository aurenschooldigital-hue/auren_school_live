import React from 'react'
import EventsHero from './components/EventsHero'
import EventsCalendar from './components/EventsCalendar'
import EditorialSpotlight from './components/EditorialSpotlight'
// import ChronicleArchive from './components/ChronicleArchive'
import EventsEthos from './components/EventsEthos'
import SmoothScroll from '@/components/ui/SmoothScroll'


const page = () => {
  return (
    <SmoothScroll>
    <div className="overflow-x-hidden">
      <EventsHero />
      <EventsCalendar />
   
      <EditorialSpotlight />
      {/* <ChronicleArchive /> */}
      <EventsEthos />
    </div>
    </SmoothScroll>
  )
}

export default page
