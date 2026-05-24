import { useState, useEffect } from "react";

const PlanetApi = () => {
   const [planets, setPlanets] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   

   const fetchPlanets = async () => {
      try {
         const response = await fetch("https://anurella.github.io/json/planets.json");
         if (!response.ok) {
            throw new Error("Network response was not ok");
         }
         const data = await response.json();
         setPlanets(data.planets);
      } catch (error) {
         setError(error.message);
      } finally {
         setLoading(false);
      }
   };
   fetchPlanets();
  

}

export default PlanetApi