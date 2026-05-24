import { useState } from 'react'
import PlanetsCard from './PlanetsCard'
import planetData from "./planets.js"

const PlanetsVisuals = () => {
  const [planets, setPlanets] = useState(planetData);
console.log(planets)

  return (
     <section id='visuals' className=' mb-7 py-22 px-7 bg-[#F2F7FF]  '>
        <h2 className='text-[#164BAF] text-center mb-5 text-3xl font-bold leading-snug'>Visualizing the Difference Between Planets</h2>
        <p className='text-center px-4'>Each planet in our solar system has unique physical characteristics, Visual comparison help highlight how vastly different terrestrial planets are from gas giants and ice giants.</p>

         <div className="planets-container mt-11 grid grid-cols-2 md:grid-cols-3 lg:justify-center gap-3 lg:mt-10 lg:grid-cols-3 lg:grid-rows-3 lg:grid lg:mx-7 lg:px-15  lg:gap-y-39 lg:h-160 ">
        {planets.map((planet, index) => (
             <PlanetsCard
               key={index}
               image={planet.image}
               name={planet.planet}
               distance={planet.distanceFromSun}
             />
           ))}
         </div>
    </section>
  )
}

export default PlanetsVisuals
