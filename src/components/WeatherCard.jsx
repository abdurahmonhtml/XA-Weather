import { getWeatherBackground } from "../utils/weatherBackground"
import { formatUnixTime } from "../utils/formatTime"

function WeatherInfo({ label, value }) {
  return <h2>{label}: {value}</h2>
}

function WeatherCard({ data }) {
  if (!data) return null

  const background = getWeatherBackground(data.weather[0].main)

  return (
    <div
      className="contents"
      style={{ backgroundImage: `url(${background})` }}
    >
      <WeatherInfo label="Location" value={data.name} />
      <WeatherInfo label="Temperature" value={`${data.main.temp}°C`} />
      <WeatherInfo label="Weather" value={data.weather[0].main} />
      <WeatherInfo label="Time" value={formatUnixTime(data.dt)} />
    </div>
  )
}

export default WeatherCard
