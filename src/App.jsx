import { useState } from 'react'
import './App.css'
import {
  getWeatherBackgroundImage,
  buildWeatherApiUrl,
  extractWeatherData,
} from "./utils/weatherHelpers"


function App() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)

  const getWeather = () => {
    if (!city) return

    fetch(buildWeatherApiUrl(city))
      .then(res => res.json())
      .then(result => setData(result))
  }

  const extracted = extractWeatherData(data)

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
              ? `url(${getWeatherBackgroundImage(data.weather[0].main)})`
              : ""
          }}
        >
          <h2>Location: {extracted?.name}</h2>
          <h2>Temperature: {extracted?.temp}°C</h2>
          <h2>Weather: {extracted?.weatherMain}</h2>
          <h2>Time: {extracted?.time ?? ""}</h2>
        </div>
      </div>
    </div>
  )
}

export default App