
import React, { useEffect, useState } from "react";
import './../styles/App.css';
import WeatherDisplay from "./WeatherDisplay";

const App = () => {
  const[weather , setWeather] = useState(null)
   useEffect(()=>{
    const getData = async()=>{
      try{
       const data = await fetch("API-Call")
       const json = await data.json()
       setWeather(json)
      }
      catch (error){
        console.log( "he hai re baba",error)
      }
    }
    getData();
   },[])
  return (
    <div>
        {/* Do not remove the main div */}
          <h2>Current Weather</h2>
           
        <WeatherDisplay weatherData={weatherData} />
      

    </div>
  )
}

export default App
