import { useEffect, useState } from "react"
import { FaExclamationTriangle } from "react-icons/fa"

const DisasterAlerts = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDisasterAlerts = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(
          "https://api.allorigins.win/raw?url=https://www.gdacs.org/xml/rss.xml"
        )

        if (!response.ok) throw new Error("Failed to fetch disaster alerts")

        const text = await response.text()
        const parser = new DOMParser()
        const xml = parser.parseFromString(text, "application/xml")
        const items = Array.from(xml.querySelectorAll("item")).slice(0, 5)

        const parsedAlerts = items.map((item) => ({
          title: item.querySelector("title")?.textContent || "Untitled",
          pubDate: item.querySelector("pubDate")?.textContent || "No date",
          link: item.querySelector("link")?.textContent || "#",
          description: item.querySelector("description")?.textContent || "",
        }))

        setAlerts(parsedAlerts)
      } catch (err) {
        console.error("Error fetching disaster alerts:", err)
        setError("Unable to load disaster alerts at this time.")
      } finally {
        setLoading(false)
      }
    }

    fetchDisasterAlerts()
  }, [])

  return (
    <div className="card border-1 shadow-none rounded-4 mt-4 bg-white">
      <div className="card-header bg-transparent border-0 px-3 pt-3 pb-1">
        <h5 className="fw-semibold text-dark mb-0">
          Disaster Alerts <FaExclamationTriangle className="text-warning me-2" />

        </h5>
      </div>

      <div className="card-body pt-2 px-3">
        {loading ? (
          <p className="text-muted">Loading disaster alerts...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : alerts.length === 0 ? (
          <p className="text-muted">No recent disaster alerts found.</p>
        ) : (
          <ul className="list-group mb-3">
            {alerts.map((alert, idx) => (
              <li key={idx} className="list-group-item border-0 px-0 pb-2">
                <a
                  href={alert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-underline text-dark fw-semibold"
                >
                  {alert.title}
                </a>
                <div className="small text-muted">
                  {new Date(alert.pubDate).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default DisasterAlerts
