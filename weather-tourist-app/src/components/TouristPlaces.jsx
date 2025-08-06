import { CiCircleInfo } from "react-icons/ci"

const TouristPlaces = ({ places, cityName }) => {
  const getWikivoyageUrl = (title) => {
    return `https://en.wikivoyage.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`
  }

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text
    return text.substr(0, maxLength) + "..."
  }

  return (
    <div className="card shadow-lg rounded-4 overflow-hidden boxy btext h-100">
      {/* Header */}
      <div className="card-header d-flex align-items-center gap-2 boxh">
        <CiCircleInfo size={22} />
        <h5 className="card-title mb-0">Tourist Information</h5>
      </div>

      {/* Body */}
      <div className="card-body">
        <h6 className="mb-3">
          <i className="bi bi-info-circle me-1"></i>
          Places to visit in <strong>{cityName}</strong>
        </h6>

        {places.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-search fs-1 mb-3"></i>
            <p className="mb-1">No tourist information found.</p>
            <small>Try searching for a more popular location.</small>
          </div>
        ) : (
          <div className="list-group list-group-flush">
            {places.map((place, index) => (
              <div
                key={index}
                className="list-group-item border-0 border-bottom py-3 px-0 bg-transparent"
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1 pe-2">
                    <h6 className=" mb-1">
                      <a
                        href={getWikivoyageUrl(place.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none btext"
                      >
                        {place.title}
                      </a>
                    </h6>
                    {place.snippet && (
                      <p className="small mb-0 text-light">
                        {truncateText(place.snippet.replace(/<[^>]*>/g, ""))}
                      </p>
                    )}
                  </div>
                  <a
                    href={getWikivoyageUrl(place.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-sm ms-2"
                    title="View more"
                  >
                    <i className="bi bi-box-arrow-up-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TouristPlaces
