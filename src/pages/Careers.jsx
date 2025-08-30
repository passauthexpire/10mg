import Peks from '@/components/career/Peks'
import React from 'react'
import Hero from '@/components/career/Hero'
import Perks from '@/components/career/Perks'
import Staff from '@/components/career/Staff'
import Current from '@/components/career/Current'
import ContactwithMap from '@/components/home/Map'


const Careers = () => {
  return (
    <div className='py-[4%]'>
      <Hero/>
      <Staff/>
      <Perks/>
      <Current/>
      <ContactwithMap/>
    </div>
    
  )
}

export default Careers