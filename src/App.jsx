import { useState } from 'react'
import './App.css'
import rain from "./assets/susan-lu4esm-rain-6812.gif"
import clear from "./assets/susan-lu4esm-sea-671.gif"
import clouds from "./assets/t0ngo-cloud-4058.gif"
import snow from "./assets/juliush-snow-1832.gif"


function App() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_KEY = "0917c6302f5a62a8e24782fe95136346"

  const getWeather = () => {
    if (!city.trim()) return

    setError(null)
    setData(null)
    setLoading(true)

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
    )
      .then(res => {
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error(`City "${city}" not found. Please check the spelling.`)
          }
          if (res.status === 401) {
            throw new Error("Invalid API key. Please contact the developer.")
          }
          throw new Error(`Weather service error (status ${res.status}). Please try again later.`)
        }
        return res.json()
      })
      .then(result => {
        if (result.cod && result.cod !== 200) {
          throw new Error(result.message || "Unexpected response from weather service.")
        }
        setData(result)
      })
      .catch(err => {
        if (err.name === "TypeError" && err.message === "Failed to fetch") {
          setError("Network error. Please check your internet connection.")
        } else {
          setError(err.message)
        }
      })
      .finally(() => {
        setLoading(false)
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
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
        />

        <button onClick={getWeather} disabled={loading}>
          {loading ? "Loading..." : "Discover"}
        </button>

        {error && <p className="error-message">{error}</p>}

        {data && data.weather && (
          <div
            className="contents"
            style={{
              backgroundImage: `url(${getBg(data.weather[0].main)})`
            }}
          >
            <h2>Location: {data.name}</h2>
            <h2>Temperature: {data.main.temp}°C</h2>
            <h2>Weather: {data.weather[0].main}</h2>
            <h2>
              Time: {new Date(data.dt * 1000).toLocaleTimeString()}
            </h2>
          </div>
        )}
      </div>
    </div>
  )
}

export default App