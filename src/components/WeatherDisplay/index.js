import './index.css'

function WeatherDisplay({weather}) {
  const {name, sys, main, weather: weatherDesc, wind} = weather

  return (
    <div className="weather-card">
      <h2>
        {name}, {sys?.country}
      </h2>
      <div className="weather-main">
        <img
          src={`https://openweathermap.org/img/wn/${weatherDesc[0]?.icon}@2x.png`}
          alt={weatherDesc[0]?.description}
          className="weather-icon"
        />
        <span className="temp">{Math.round(main.temp)}°C</span>
      </div>
      <p className="desc">{weatherDesc[0]?.description}</p>
      <div className="weather-info">
        <div>
          <span>Humidity: </span>
          <strong>{main.humidity}%</strong>
        </div>
        <div>
          <span>Wind: </span>
          <strong>{wind.speed} m/s</strong>
        </div>
      </div>
    </div>
  )
}
export default WeatherDisplay
