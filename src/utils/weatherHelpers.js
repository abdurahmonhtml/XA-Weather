import rain from "../assets/susan-lu4esm-rain-6812.gif"
import clear from "../assets/susan-lu4esm-sea-671.gif"
import clouds from "../assets/t0ngo-cloud-4058.gif"
import snow from "../assets/juliush-snow-1832.gif"

export const API_KEY = "0917c6302f5a62a8e24782fe95136346"

export const getWeatherBackgroundImage = (weather) => {
  if (weather === "Clear") return clear
  if (weather === "Clouds") return clouds
  if (weather === "Rain") return rain
  if (weather === "Snow") return snow
  return clear
}

export const buildWeatherApiUrl = (city) => {
  return `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
}

export const formatUnixTimestamp = (unixTimestamp) => {
  if (!unixTimestamp) return ""
  return new Date(unixTimestamp * 1000).toLocaleTimeString()
}

export const extractWeatherData = (data) => {
  if (!data) return null
  return {
    name: data.name ?? "",
    temp: data.main?.temp ?? null,
    weatherMain: data.weather?.[0]?.main ?? "",
    time: data.dt ? formatUnixTimestamp(data.dt) : "",
  }
}
