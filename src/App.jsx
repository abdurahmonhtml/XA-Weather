import { useState } from 'react'
import './App.css'
import rain from "./assets/susan-lu4esm-rain-6812.gif"
import clear from "./assets/susan-lu4esm-sea-671.gif"
import clouds from "./assets/t0ngo-cloud-4058.gif"
import snow from "./assets/juliush-snow-1832.gif"


function App() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)

  const API_KEY = "0917c6302f5a62a8e24782fe95136346"

  const getWeather = () => {
    if (!city) return

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(result => setData(result))
  }

  const getBg = (weather) => {
    if (weather === "Clear") return clear
    if (weather === "Clouds") return clouds
    if (weather === "Rain") return rain
    if (weather === "Snow") return snow
    return clear
  }

  return (
    <div className="App">
      <div className="container">
        <h1>Enter the location</h1>

        <input
          type="text"
          placeholder="Enter the location"
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Discover</button>

        <div
          className="contents"
          style={{
            backgroundImage: data
              ? `url(${getBg(data.weather[0].main)})`
              : ""
          }}
        >
          <h2>Location: {data?.name}</h2>
          <h2>Temperature: {data?.main?.temp}°C</h2>
          <h2>Weather: {data?.weather?.[0]?.main}</h2>
          <h2>
            Time: {data
              ? new Date(data.dt * 1000).toLocaleTimeString()
              : ""}
          </h2>
        </div>
      </div>
    </div>
  )
}

export default App