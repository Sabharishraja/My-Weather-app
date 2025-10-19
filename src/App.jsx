import { useState , useEffect } from 'react'
import axios from 'axios';
import viteLogo from '/vite.png'
import './App.css'

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const apikey = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    document.title = "My Weather App";
    const favicon = document.querySelector("link[rel='icon']");
    favicon.href = "/vite.png"
  }, [city]);

  function search() {
    axios.get(`https://api.weatherstack.com/current?access_key=${apikey}&query=${city}`)
      .then((response) => {
        setWeather(response.data);
      })
      .catch((error) => {
        console.error("Error fetching weather data:", error);
      });
  }

  return (
    <>
      <img src={viteLogo} className="App-logo" alt="Weatherapp logo" />
      <h1 className='Heading'>MY WEATHER APP</h1>
      <h3 className='desc'>Know you city's weather</h3>
      <div className='container'>
        <input type="text" className='inputBox' value={city} onChange={(e) => setCity(e.target.value)} placeholder='Enter City Name'/>
        <button className='btn' onClick={search}>Get Weather</button>
      </div>
      <div className="weatherDetails">
  {weather? (
    <>
      <div className="temperature">{weather.current.temperature}°C</div>
      <div className="cityName">{weather.location.name}</div>
      <div className="description">{weather.current.weather_descriptions[0]}</div>
    </>
  ) : (
    <p>Enter a city and click “Get Weather”</p>
  )
  }
</div> 
<div className='footer'> 
  <p>Developed by Sabharishraja@{new Date().getFullYear()}</p>
</div>
    </>
  )
}

export default App
