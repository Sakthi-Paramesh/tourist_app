import { useEffect, useState } from "react"
import { FaHospitalAlt, FaMapMarkerAlt } from "react-icons/fa"
import { CiWarning } from "react-icons/ci";

const NearbyServices = ({ lat, lon }) => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const fetchNearbyServices = async () => {
      setLoading(true)
      setError(null)
      try {
        const query = `
          [out:json];
          (
            node(around:3000, ${lat}, ${lon})[emergency=fire_station];
            node(around:3000, ${lat}, ${lon})[amenity=hospital];
            node(around:3000, ${lat}, ${lon})[healthcare=clinic];
            node(around:3000, ${lat}, ${lon})[emergency=first_aid];
          );
          out body;
        `
        const response = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          body: query,
        })
        if (!response.ok) throw new Error("Failed to fetch Overpass data")
        const data = await response.json()
        setServices(data.elements || [])
      } catch (err) {
        console.error("Error fetching nearby services:", err)
        setError("Unable to load nearby services. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    if (lat && lon) fetchNearbyServices()
  }, [lat, lon])

  const visibleServices = showAll ? services : services.slice(0, 5)

  return (
    <div className="card border-1 shadow-none rounded-4 mt-4 bg-white">
      <div className="card-header bg-transparent border-1 px-3 pt-3 pb-1">
        <h5 className="fw-semibold text-dark mb-0">
          Emergency Services  <CiWarning className="text-danger me-2" />
        </h5>
      </div>

      <div className="card-body pt-2 px-3">
        {loading ? (
          <p className="text-muted">Loading nearby services...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : services.length === 0 ? (
          <p className="text-muted">No emergency services found within 3km.</p>
        ) : (
          <>
            <ul className="list-group mb-3">
              {visibleServices.map((service, idx) => (
                <li
                  key={idx}
                  className="list-group-item d-flex align-items-center border-0 px-0"
                >
               
                  <span className="text-dark">
                    • {service.tags.name || "Unnamed Location"}{" "}
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${service.lat}&mlon=${service.lon}#map=16/${service.lat}/${service.lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ms-2 small text-decoration-underline"
                    >
                      View
                    <FaMapMarkerAlt className="text-success" />

                    </a>
                  </span>
                </li>
              ))}
            </ul>

            {services.length > 5 && (
              <button
                className="btn btn-light btn-sm border"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show Less" : `Show ${services.length - 5} More`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default NearbyServices
