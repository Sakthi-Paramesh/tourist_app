"use client"

import { useState } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import WeatherCard from "./components/WeatherCard"
import TouristPlaces from "./components/TouristPlaces"
import CitySearch from "./components/CitySearch"
import Details from "./components/Details"
import NearbyServices from "./components/NearbyServices"
import NearbyNews from "./components/NearbyNews"
import DisasterAlerts from "./components/DisasterAlerts"

// React Icons
import { HiLocationMarker } from "react-icons/hi"
import { AiFillWarning } from "react-icons/ai"

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [touristPlaces, setTouristPlaces] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCitySearch = async (cityName) => {
    setLoading(true)
    setError("")
    setWeatherData(null)
    setTouristPlaces([])

    try {
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`
      )

      if (!weatherResponse.ok) {
        throw new Error("City not found")
      }

      const weather = await weatherResponse.json()
      setWeatherData(weather)

      const wikivoyageResponse = await fetch(
        `https://en.wikivoyage.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(cityName)}&origin=*`
      )

      const wikivoyageData = await wikivoyageResponse.json()

      if (wikivoyageData.query?.search) {
        setTouristPlaces(wikivoyageData.query.search.slice(0, 5))
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container p-4" style={{ maxWidth: "1300px" }}>
        <h1 className="text-center mb-4 d-flex align-items-center justify-content-center gap-2 fs-1">
          <HiLocationMarker className="fs-2" />
          <span className="tcolor px-4 rounded-5">CitySense</span>
        </h1>

        <CitySearch onSearch={handleCitySearch} loading={loading} />

        {error && (
          <div className="alert alert-danger mt-3 d-flex align-items-center">
            <AiFillWarning size={20} className="me-2" />
            <div>{error}</div>
          </div>
        )}

        {loading && (
          <div className="text-center mt-4">
            <div
              className="spinner-grow text-primary"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-secondary fw-medium">Fetching data, please wait...</p>
          </div>
        )}

        {weatherData && (
          <div className="row mt-5 g-4">
            <div className="col-12 col-lg-6">
              <WeatherCard weather={weatherData} />
            </div>
            <div className="col-12 col-lg-6">
              <TouristPlaces places={touristPlaces} cityName={weatherData.name} />
            </div>
                        <NearbyServices lat={weatherData.coord.lat} lon={weatherData.coord.lon} />
            <Details cityName={weatherData.name} />
<NearbyNews city={weatherData.name} />
<DisasterAlerts />


          </div>
        )}
      </div>
    </div>
  )
}

export default App
