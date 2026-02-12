import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import Cars from '../Components/Cars'
import Testimonial from '../Components/Testimonial'
import Footer from '../Components/Footer'

function Home() {
  return (
    <div>
        <Navbar/>
        <Banner/>
        <Cars/>
        <Testimonial/>
        <Footer/>
    </div>
  )
}

export default Home

