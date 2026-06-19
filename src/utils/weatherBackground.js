import rain from "../assets/susan-lu4esm-rain-6812.gif"
import clear from "../assets/susan-lu4esm-sea-671.gif"
import clouds from "../assets/t0ngo-cloud-4058.gif"
import snow from "../assets/juliush-snow-1832.gif"

const backgrounds = {
  Clear: clear,
  Clouds: clouds,
  Rain: rain,
  Snow: snow,
}

export function getWeatherBackground(weather) {
  return backgrounds[weather] || clear
}
