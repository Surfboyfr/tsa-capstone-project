import React from 'react'
import video from '../assets/Solar-System.mp4'

const PlanetData = () => {
  return (
   
     <section className='flex flex-col-reverse lg:flex lg:items-center p-3 mb-5 md:p-10 md:flex-row gap-5  lg:min-h-140'>
        <div className="image w-full px-5 h-70  lg:h-100 lg:w-1/2">
         
           <video
              autoPlay
              muted
              controls
              loop
              className='w-full h-full object-cover rounded-4xl'>
              
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
           </video>
        </div>
        <div className="data w-full lg:w-1/2 flex flex-col justify-center items-start mt-30 p-5 lg:p-15 lg:mt-7  border-[#164BAF] ">
           <div className="info -mt-25">
           <h1 className='text-[#164BAF] text-center gap-5 mb-5 text-3xl leading-snug font-bold md:text-4xl lg:text-3xl'>
              How Planetary Data Helps Us Understand Space
           </h1>

              <p className='text-center'>Planetary science goes beyond images. Comparing <span className='text-[#1274A4] font-bold'>mass</span>, <span className='text-[#1274A4] font-bold'>diameter</span>, <span className='text-[#1274A4] font-bold'>gravity</span> and <span className='text-[#1274A4] font-bold'>density</span>, we gain insight into how planets form, behave and interact within the solar system.</p>
              </div>
        </div>
     </section>
  )
}

export default PlanetData