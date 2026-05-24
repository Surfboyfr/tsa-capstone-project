import React from 'react'

const Footer = () => {
  return (
     <section className='bg-[#051540] text-white'>
        <div className="footer p-5 lg:flex flex-col lg:px-22 ">
           <div className="top p-3 border-b-[#FFFFFF70] border-b lg:py-3 lg:h-32 flex flex-col">
              <h3 className='text-xl mb-3'>About</h3>
              <p>first name of group members</p>
           </div>
           <div className="bottom w-full lg:flex justify-between mt-5">
              <div>
                 <p>2026 Design by Amaka & Ifeoma A.</p>
                 <div className='lg:w-full lg:flex'>
                    <p>Built by Group 7. </p>
                    <p className='md:ml-2 lg:ml-2'> All rights reserved </p>
                    </div>
              </div>
              <div className='my-4 flex flex-col justify-end'>
              <p>TSAcademy</p>
           </div>
           </div>
           
        </div>
    </section>
  )
}

export default Footer