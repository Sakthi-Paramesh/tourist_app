import { TiWeatherPartlySunny } from "react-icons/ti"
import { WiSunset } from "react-icons/wi";
import { WiSunrise } from "react-icons/wi";
import { IoMdSpeedometer } from "react-icons/io";
import { GiSpeedBoat } from "react-icons/gi";
import { IoWaterOutline } from "react-icons/io5";
import { IoThermometerOutline } from "react-icons/io5";
import Details from "./Details";

const WeatherCard = ({ weather }) => {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  }

  const formatTemperature = (temp) => Math.round(temp)

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="card shadow-lg boxy btext rounded-4 overflow-hidden h-100">
      {/* Header */}
      <div className="card-header boxh  d-flex align-items-center gap-2">
        <TiWeatherPartlySunny size={25} />
        <h5 className="card-title mb-0">Current Weather</h5>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="row align-items-center mb-4">
          <div className="col-12 col-md-6 text-center text-md-start">
            <h3 className="mb-1">{weather.name}, {weather.sys.country}</h3>
            <p >
              <i className="bi bi-geo-alt me-1"></i>
              {weather.coord.lat.toFixed(2)}°, {weather.coord.lon.toFixed(2)}°
            </p>
            <h2 className="display-4">
              {formatTemperature(weather.main.temp)}°C
            </h2>
            <p className="text-capitalize fs-5  mb-0">
              {weather.weather[0].description}
            </p>
          </div>
        </div>

        <hr />
 

        {/* Weather Info Grid */}
        <div className="row g-4 text-center">
          <div className="col-6 col-md-4">
            <IoThermometerOutline size={30} className="text-primary-emphasis" />
            <p className="small  mb-1">Feels Like</p>
            <p className="fw-semibold">{formatTemperature(weather.main.feels_like)}°C</p>
          </div>
          <div className="col-6 col-md-4">
          <IoWaterOutline size={30} className="text-primary"/>

            <p className="small  mb-1">Humidity</p>
            <p className="fw-semibold">{weather.main.humidity}%</p>
          </div>
          <div className="col-6 col-md-4">
            <GiSpeedBoat size={30} className="text-success" />
            <p className="small mb-1">Wind Speed</p>
            <p className="fw-semibold">{weather.wind.speed} m/s</p>
          </div>
          <div className="col-6 col-md-4">
            <IoMdSpeedometer size={30} className="text-" />
            <p className="small  mb-1">Pressure</p>
            <p className="fw-semibold">{weather.main.pressure} hPa</p>
          </div>
          <div className="col-6 col-md-4">
            <WiSunrise size={30} className="text-warning" />
            <p className="small mb-1">Sunrise</p>
            <p className="fw-semibold">{formatTime(weather.sys.sunrise)}</p>
          </div>
          <div className="col-6 col-md-4">
            <WiSunset size={30} className="text-danger" />
            <p className="small  mb-1">Sunset</p>
            <p className="fw-semibold">{formatTime(weather.sys.sunset)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
