import React from 'react'
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experiences from "./components/Experiences/Experiences";
import Projects from "./components/Projects/Projects";
import Header from "./components/Header/Header";
import Education from "./components/Eduaction/Education"
import BlurBlob from "./BlurBlob";
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <div>
      {/* Gradient Image */}
      <img
        className="absolute top-0 right-0 opacity-60 -z-10"
        src="/gradient.png"
        alt="Gradient-img"
      />

      {/* Blur Effect */}
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10"></div>

      <BlurBlob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '40%' }} />
      <Header />
      <About />
      <Skills />
      <Experiences />
      <Projects />
      <Education />
      <Footer />
    </div>
  )
}

export default App
