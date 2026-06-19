import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('App component', () => {
  it('renders the heading', () => {
    render(<App />)
    expect(screen.getByText('Enter the location')).toBeInTheDocument()
  })

  it('renders the input field with placeholder', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Enter the location')
    expect(input).toBeInTheDocument()
  })

  it('renders the Discover button', () => {
    render(<App />)
    expect(screen.getByText('Discover')).toBeInTheDocument()
  })

  it('shows empty weather data by default', () => {
    render(<App />)
    expect(screen.getByText('Location:')).toBeInTheDocument()
    expect(screen.getByText(/Temperature:/)).toBeInTheDocument()
    expect(screen.getByText('Weather:')).toBeInTheDocument()
    expect(screen.getByText('Time:')).toBeInTheDocument()
  })

  it('does not call fetch when button is clicked with empty input', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    render(<App />)
    fireEvent.click(screen.getByText('Discover'))
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('calls fetch with the correct URL when a city is entered and button is clicked', async () => {
    const mockWeatherResponse = {
      name: 'London',
      main: { temp: 12 },
      weather: [{ main: 'Clouds' }],
      dt: 1700000000,
    }

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(mockWeatherResponse),
    })

    render(<App />)
    const input = screen.getByPlaceholderText('Enter the location')
    const button = screen.getByText('Discover')

    await userEvent.type(input, 'London')
    fireEvent.click(button)

    expect(globalThis.fetch).toHaveBeenCalledTimes(1)
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('q=London')
    )
  })

  it('displays weather data after a successful fetch', async () => {
    const mockWeatherResponse = {
      name: 'Tokyo',
      main: { temp: 25.3 },
      weather: [{ main: 'Clear' }],
      dt: 1700000000,
    }

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(mockWeatherResponse),
    })

    render(<App />)
    const input = screen.getByPlaceholderText('Enter the location')
    const button = screen.getByText('Discover')

    await userEvent.type(input, 'Tokyo')
    fireEvent.click(button)

    await waitFor(() => {
      expect(screen.getByText('Location: Tokyo')).toBeInTheDocument()
    })
    expect(screen.getByText('Temperature: 25.3°C')).toBeInTheDocument()
    expect(screen.getByText('Weather: Clear')).toBeInTheDocument()
  })

  it('updates city state when input changes', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: () =>
        Promise.resolve({
          name: 'Berlin',
          main: { temp: 8 },
          weather: [{ main: 'Rain' }],
          dt: 1700000000,
        }),
    })

    render(<App />)
    const input = screen.getByPlaceholderText('Enter the location')
    await userEvent.type(input, 'Berlin')
    fireEvent.click(screen.getByText('Discover'))

    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('q=Berlin')
    )
  })

  it('sets background image after weather data loads', async () => {
    const mockWeatherResponse = {
      name: 'Moscow',
      main: { temp: -5 },
      weather: [{ main: 'Snow' }],
      dt: 1700000000,
    }

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(mockWeatherResponse),
    })

    render(<App />)
    await userEvent.type(
      screen.getByPlaceholderText('Enter the location'),
      'Moscow'
    )
    fireEvent.click(screen.getByText('Discover'))

    await waitFor(() => {
      expect(screen.getByText('Location: Moscow')).toBeInTheDocument()
    })

    const contentsDiv = screen.getByText('Location: Moscow').closest('.contents')
    expect(contentsDiv).toHaveStyle({ backgroundImage: expect.stringContaining('url(') })
  })

  it('does not set background image when no data is loaded', () => {
    render(<App />)
    const contentsDiv = screen.getByText(/Location:/).closest('.contents')
    expect(contentsDiv.style.backgroundImage).toBe('')
  })
})
