const API_KEY = "0917c6302f5a62a8e24782fe95136346"
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

export function fetchWeather(city) {
  return fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`)
    .then((res) => res.json())
}
