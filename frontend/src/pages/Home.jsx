import React from 'react'
import Navbar from '../sections/Navbar'
import Hero from '../sections/Hero'
import ButtonGradient from '../assets/ButtonGradient'
import Faq from '../sections/Faq'
import Visualize from '../sections/Visualize'
import Aboutus from '../sections/Aboutus'
import Footer from '../sections/Footer'

const Home = () => {
  return (
    <div>
    <Navbar/>
    <Hero/>
    <Visualize/>
    <Faq/>
    <Aboutus/>
    <Footer/>
    <ButtonGradient />
    </div>
  )
}

export default Home
