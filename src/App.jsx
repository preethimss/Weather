import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const apiKey = import.meta.env.VITE_WEATHERSTACK_KEY

  const handleSearch = async () => {
    if (!apiKey) {
      setError('API key missing. Add VITE_WEATHERSTACK_KEY to your .env file.')
      setWeather(null)
      return
    }
    if (!city.trim()) {
      setError('Please enter a city name.')
      setWeather(null)
      return
    }

    setError('')
    setWeather(null)
    setLoading(true)

    try {
      const response = await axios.get('http://api.weatherstack.com/current', {
        params: {
          access_key: apiKey,
          query: city.trim(),
        },
      })

      if (response.data.error) {
        setError(response.data.error.info || 'City not found. Please try another.')
        setWeather(null)
        return
      }

      setWeather(response.data)
    } catch (err) {
      setError('Failed to fetch weather. Check your connection or API key.')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="message">Loading...</p>}

      {error && <p className="message error">{error}</p>}

      {weather && weather.location && weather.current && (
        <div className="weather-card">
          <h2>{weather.location.name}, {weather.location.country}</h2>
          <div className="temp">{weather.current.temperature}°C</div>
          <p className="description">{weather.current.weather_descriptions?.[0]}</p>
          {weather.current.weather_icons?.[0] && (
            <img
              src={weather.current.weather_icons[0]}
              alt="Weather"
              className="weather-icon"
            />
          )}
          <div className="details">
            <span>Humidity: {weather.current.humidity}%</span>
            <span>Wind: {weather.current.wind_speed} km/h</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
