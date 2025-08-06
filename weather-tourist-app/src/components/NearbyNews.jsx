import { useEffect, useState } from "react"
import { FaRegNewspaper } from "react-icons/fa"

const NearbyNews = ({ city }) => {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const API_KEY = "9f697986fd27b57e4826cf9120a6ffbe" // ✅ Replace with your actual key

  useEffect(() => {
    const fetchNews = async () => {
      if (!city) return
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://gnews.io/api/v4/search?q=${encodeURIComponent(city)}&lang=en&country=in&max=10&apikey=${API_KEY}`
        )

        if (!response.ok) throw new Error("Failed to fetch news")

        const data = await response.json()
        setNews(data.articles || [])
      } catch (err) {
        console.error("Error fetching news:", err)
        setError("Unable to load news at this time.")
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [city])

  const visibleNews = showAll ? news : news.slice(0, 5)

  return (
    <div className="card border-1 shadow-none rounded-4 mt-4 bg-white">
      <div className="card-header bg-transparent border-0 px-3 pt-3 pb-1">
        <h5 className="fw-semibold text-dark mb-0">
          News <FaRegNewspaper className="text-info me-2" />

        </h5>
      </div>

      <div className="card-body pt-2 px-3">
        {loading ? (
          <p className="text-muted">Loading local news...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : news.length === 0 ? (
          <p className="text-muted">No recent news found for {city}.</p>
        ) : (
          <>
            <ul className="list-group mb-3">
              {visibleNews.map((article, idx) => (
                <li
                  key={idx}
                  className="list-group-item border-0 px-0 pb-2"
                >
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-underline text-dark fw-semibold"
                  >
                    {article.title.length > 100
                      ? article.title.slice(0, 100) + "..."
                      : article.title}
                  </a>
                  <div className="small text-muted">
                    {article.source?.name || "Unknown Source"} —{" "}
                    {new Date(article.publishedAt).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>

            {news.length > 5 && (
              <button
                className="btn btn-light btn-sm border"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show Less" : `Show ${news.length - 5} More`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default NearbyNews
