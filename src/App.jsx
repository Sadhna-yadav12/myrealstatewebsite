import React from 'react'

import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Testimonails from './components/Testimonails'
import Contact from './components/Contact'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/Footer'
// import BackgroundColor from './components/BackgroundColor'
import Passwordgenrator from './components/Passwordgenrator'
const App = () => {
  return (
    <div className='w-full overflow-hidden'>
     <ToastContainer/>
      <Header/>
      <About/>
      <Projects/>
      <Testimonails/>
      <Contact/>
      <Passwordgenrator/>
      <Footer/>
    
    </div>
  )
}

export default App
