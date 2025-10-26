import {useState} from 'react'
import SearchBar from './components/SearchBar'
import WeatherDisplay from './components/WeatherDisplay'
import LoadingIndicator from './components/LoadingIndicator'
import ErrorAlert from './components/ErrorAlert'
import './App.css'

// Sample data for two cities
const SAMPLE_WEATHER = {
  hyderabad: {
    name: 'Hyderabad',
    sys: {country: 'IN'},
    main: {temp: 29.5, humidity: 61},
    weather: [{description: 'partly cloudy', icon: '02d'}],
    wind: {speed: 2.4},
  },
  london: {
    name: 'London',
    sys: {country: 'GB'},
    main: {temp: 16.2, humidity: 82},
    weather: [{description: 'light rain', icon: '10d'}],
    wind: {speed: 4.3},
  },
}

function App() {
  const [setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Use local sample data instead of API
  const fetchWeather = async cityName => {
    setLoading(true)
    setError('')
    setWeather(null)
    setTimeout(() => {
      const cityKey = cityName.trim().toLowerCase()
      if (SAMPLE_WEATHER[cityKey]) {
        setWeather(SAMPLE_WEATHER[cityKey])
        setCity(cityName)
      } else {
        setError('City not found or API error')
      }
      setLoading(false) // <- THIS LINE should be inside setTimeout and outside of the if/else
    }, 600)
  }

  return (
    <div className="app-bg">
      <div className="weather-app-container">
        <SearchBar onSearch={fetchWeather} />
        {loading && <LoadingIndicator />}
        {error && <ErrorAlert message={error} />}
        {weather && <WeatherDisplay weather={weather} />}
      </div>
    </div>
  )
}
export default App
