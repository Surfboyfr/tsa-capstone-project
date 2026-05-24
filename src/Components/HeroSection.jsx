import React from 'react'
import logo from '../assets/logo.png'
import globe from '../assets/globe.png'


const HeroSection = ({}) => {
  return (
     <section className='bg-[#051540] flex flex-col min-h-screen'>
            <div className="nav px-6 md:px-10 lg:px-15 py-5">
               <img src={logo} alt="Logo" className='w-24 md:w-32' />
            </div>
        <main className='flex flex-col-reverse  md:flex-row flex-1 w-full'>
           <div className="explore w-full md:w-1/2 flex flex-col justify-center md:items-center items-start gap-3 p-6 py-10 md:p-10  lg:p-15">
              <div>
              <h1 className="text-white text-3xl text-center mb-5 md:text-3xl lg:text-5xl font-bold leading-snug lg:mb-5">Explore Our Solar <br />System Through Data</h1>
                 <p className='text-white text-center text-sm mb-5 px-9 md:text-base leading-relaxed lg:text-left lg:tracking-wider'>Understand the planets not just by name, but by measureable facts. From size and mass to gravity and density, this page breaks down the solar system in a clear, data-driven way</p>
                 </div>
              <div className='flex gap-4 w-full lg:justify-start justify-center lg:ml-17'>
                 <button id='explore' className="btn  px-5 py-2  rounded bg-blue-800 text-white " onClick={()=>{document.getElementById('visuals').scrollIntoView({behavior:'smooth'})}}>
                    Explore the Data
                 </button>
                   <button className="btn border px-5 py-2 w-36 rounded text-white *:" onClick={()=>{document.getElementById('form').scrollIntoView({behavior:'smooth'})}}>Contact Us</button>
              </div>
           </div>

           <div className="globe w-full md:w-1/2 flex justify-center items-center">
              <img src={globe} alt="" />
           </div>
        </main>
    </section>
  )
}

export default HeroSection