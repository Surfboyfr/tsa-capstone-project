import React from 'react'

const PlanetsCard = ({ image, name, distance }) => {
  

  
  return (
    <div className='rounded-lg shadow-lg text-center bg-white pb-5 lg:h-63 lg:max-w-70 '>
      <div className="w-full h-40 mb-3 ">
        <img src={image} alt={name} className='lg:w-full  lg:h-40 md:h-40 h-40 w-full'/>
      </div>
      <h3>{name}</h3>
      <p>Distance from Sun:{distance}</p>
    </div>
  )
}

export default PlanetsCard