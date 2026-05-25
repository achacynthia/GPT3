import React from 'react'
import { Blog, Footer, Header, Feature, Possibility,WhatGPT3 } from './container'
import { CTA, Brand, Navbar } from './components'
import './App.css'
 
const App = () => {
  return (
    <div>
      <div className="App">
        <div className="gradient__bg">
          <Navbar />
          <Header />
        </div>
        <Brand />
        <WhatGPT3 />
        <Feature />
        <Possibility />
        <CTA />
        <Blog />
        <Footer />
      </div>
    </div>
  )
}

export default App