import { useState } from 'react'
import HeroSection from './Components/HeroSection'
import './App.css'
import PlanetData from './Components/PlanetData'
import PlanetsVisuals from './Components/PlanetsVisuals'
import Table from './Components/Table'
import Form from './Components/Form'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <HeroSection />
        <PlanetData />
        <PlanetsVisuals />
        <Table />
        <Form />
        <Footer />
      </div>
    </>
  )
}

export default App
