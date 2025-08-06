// components/Details.jsx
import { useEffect, useState } from "react"
 import { FcWikipedia } from "react-icons/fc";
const Details = ({ cityName }) => {
  const [summary, setSummary] = useState("")
  const [pageUrl, setPageUrl] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchCitySummary = async () => {
      setLoading(true)
      setError("")
      try {
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cityName)}`
        )
        if (!response.ok) throw new Error("No Wikipedia summary found.")
        const data = await response.json()
        setSummary(data.extract)
        setPageUrl(data.content_urls.desktop.page)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (cityName) {
      fetchCitySummary()
    }
  }, [cityName])

  return (
    <div className="card shadow-sm rounded-4 mt-4">
      <div className="card-body">
        <h5 className="card-title">About {cityName} <FcWikipedia /> </h5>

        {loading && <p className="text-muted">Loading details...</p>}
        {error && <p className="text-danger">{error}</p>}

        {!loading && !error && (
          <>
            <p className="card-text">{summary}</p>
            {pageUrl && (
              <a
                href={pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-primary"
              >
                Read more on Wikipedia
              </a>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Details
