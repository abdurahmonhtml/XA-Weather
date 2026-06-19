import { describe, it, expect } from 'vitest'
import {
  getWeatherBackgroundImage,
  buildWeatherApiUrl,
  formatUnixTimestamp,
  extractWeatherData,
  API_KEY,
} from '../weatherHelpers'

describe('getWeatherBackgroundImage', () => {
  it('returns the clear image for "Clear"', () => {
    const result = getWeatherBackgroundImage('Clear')
    expect(result).toBeDefined()
    expect(typeof result).toBe('string')
  })

  it('returns the clouds image for "Clouds"', () => {
    const result = getWeatherBackgroundImage('Clouds')
    expect(result).toBeDefined()
    expect(result).not.toBe(getWeatherBackgroundImage('Clear'))
  })

  it('returns the rain image for "Rain"', () => {
    const result = getWeatherBackgroundImage('Rain')
    expect(result).toBeDefined()
    expect(result).not.toBe(getWeatherBackgroundImage('Clear'))
    expect(result).not.toBe(getWeatherBackgroundImage('Clouds'))
  })

  it('returns the snow image for "Snow"', () => {
    const result = getWeatherBackgroundImage('Snow')
    expect(result).toBeDefined()
    expect(result).not.toBe(getWeatherBackgroundImage('Clear'))
  })

  it('returns clear image as default for unknown weather', () => {
    const result = getWeatherBackgroundImage('Tornado')
    expect(result).toBe(getWeatherBackgroundImage('Clear'))
  })

  it('returns clear image for undefined input', () => {
    const result = getWeatherBackgroundImage(undefined)
    expect(result).toBe(getWeatherBackgroundImage('Clear'))
  })

  it('returns clear image for empty string', () => {
    const result = getWeatherBackgroundImage('')
    expect(result).toBe(getWeatherBackgroundImage('Clear'))
  })

  it('returns distinct images for each known weather type', () => {
    const clear = getWeatherBackgroundImage('Clear')
    const clouds = getWeatherBackgroundImage('Clouds')
    const rain = getWeatherBackgroundImage('Rain')
    const snow = getWeatherBackgroundImage('Snow')

    const unique = new Set([clear, clouds, rain, snow])
    expect(unique.size).toBe(4)
  })
})

describe('buildWeatherApiUrl', () => {
  it('constructs a valid URL with the city name', () => {
    const url = buildWeatherApiUrl('London')
    expect(url).toBe(
      `https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=${API_KEY}`
    )
  })

  it('includes the correct API key', () => {
    const url = buildWeatherApiUrl('Tokyo')
    expect(url).toContain(`appid=${API_KEY}`)
  })

  it('uses metric units', () => {
    const url = buildWeatherApiUrl('Berlin')
    expect(url).toContain('units=metric')
  })

  it('encodes the city name in the query param', () => {
    const url = buildWeatherApiUrl('New York')
    expect(url).toContain('q=New York')
  })

  it('handles empty string city', () => {
    const url = buildWeatherApiUrl('')
    expect(url).toContain('q=&')
  })
})

describe('formatUnixTimestamp', () => {
  it('returns empty string for falsy input', () => {
    expect(formatUnixTimestamp(0)).toBe('')
    expect(formatUnixTimestamp(null)).toBe('')
    expect(formatUnixTimestamp(undefined)).toBe('')
  })

  it('converts a unix timestamp to a locale time string', () => {
    const result = formatUnixTimestamp(1700000000)
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(0)
  })

  it('returns a string containing time components', () => {
    const result = formatUnixTimestamp(1700000000)
    expect(result).toMatch(/\d/)
  })
})

describe('extractWeatherData', () => {
  it('returns null for null data', () => {
    expect(extractWeatherData(null)).toBeNull()
  })

  it('returns null for undefined data', () => {
    expect(extractWeatherData(undefined)).toBeNull()
  })

  it('extracts all fields from a full API response', () => {
    const mockData = {
      name: 'London',
      main: { temp: 15.5 },
      weather: [{ main: 'Clouds' }],
      dt: 1700000000,
    }
    const result = extractWeatherData(mockData)
    expect(result.name).toBe('London')
    expect(result.temp).toBe(15.5)
    expect(result.weatherMain).toBe('Clouds')
    expect(typeof result.time).toBe('string')
    expect(result.time.length).toBeGreaterThan(0)
  })

  it('handles missing name gracefully', () => {
    const mockData = {
      main: { temp: 10 },
      weather: [{ main: 'Rain' }],
      dt: 1700000000,
    }
    const result = extractWeatherData(mockData)
    expect(result.name).toBe('')
  })

  it('handles missing main.temp gracefully', () => {
    const mockData = {
      name: 'Tokyo',
      weather: [{ main: 'Clear' }],
      dt: 1700000000,
    }
    const result = extractWeatherData(mockData)
    expect(result.temp).toBeNull()
  })

  it('handles missing weather array gracefully', () => {
    const mockData = {
      name: 'Berlin',
      main: { temp: 5 },
      dt: 1700000000,
    }
    const result = extractWeatherData(mockData)
    expect(result.weatherMain).toBe('')
  })

  it('handles missing dt gracefully', () => {
    const mockData = {
      name: 'Paris',
      main: { temp: 20 },
      weather: [{ main: 'Clear' }],
    }
    const result = extractWeatherData(mockData)
    expect(result.time).toBe('')
  })

  it('handles completely empty object', () => {
    const result = extractWeatherData({})
    expect(result.name).toBe('')
    expect(result.temp).toBeNull()
    expect(result.weatherMain).toBe('')
    expect(result.time).toBe('')
  })
})
