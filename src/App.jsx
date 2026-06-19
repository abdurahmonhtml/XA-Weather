import { useState } from 'react'
import './App.css'
import rain from "./assets/susan-lu4esm-rain-6812.gif"
import clear from "./assets/susan-lu4esm-sea-671.gif"
import clouds from "./assets/t0ngo-cloud-4058.gif"
import snow from "./assets/juliush-snow-1832.gif"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const getWeather = () => {
    const trimmed = city.trim()
    if (!trimmed || trimmed.length > 100) return

    setError(null)
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(trimmed)}&units=metric&appid=${API_KEY}`
    )
      .then(res => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then(result => {
        if (result.cod && result.cod !== 200) {
          setError(result.message || "City not found")
          setData(null)
        } else {
          setData(result)
        }
      })
      .catch(() => {
        setError("Failed to fetch weather data")
        setData(null)
      })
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
          maxLength={100}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Discover</button>

        {error && <p className="error">{error}</p>}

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