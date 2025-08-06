"use client"

import { useState } from "react"
import { IoSearch } from "react-icons/io5"

const CitySearch = ({ onSearch, loading }) => {
  const [city, setCity] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  return (
    <div className="d-flex justify-content-center">
      <div className="card-body p-4 w-100" style={{ maxWidth: "600px" }}>
        <form onSubmit={handleSubmit}>
          <div className="input-group input-group-lg">
            {/* Input Field */}
            <input
              type="text"
              className="form-control rounded-start-pill"
              id="cityInput"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Plan your destination..."
              disabled={loading}
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="btn  sbox rounded-end-pill d-flex align-items-center gap-2 px-4"
              disabled={loading || !city.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner-grow spinner-grow-sm text-light" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  Searching...
                </>
              ) : (
                <>
                  <IoSearch size={24} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CitySearch
