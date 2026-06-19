import { useState } from 'react'
import './App.css'
import { fetchWeather } from './utils/api'
import SearchInput from './components/SearchInput'
import WeatherCard from './components/WeatherCard'

function App() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)

  const getWeather = () => {
    if (!city) return
    fetchWeather(city).then((result) => setData(result))
  }

  return (
    <div className="App">
      <div className="container">
        <SearchInput onCityChange={setCity} onSearch={getWeather} />
        <WeatherCard data={data} />
      </div>
    </div>
  )
}

export default App
