
import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ locations, onSelect }) {
  const [query, setQuery] = useState("");

  function highlightMatch(text, search) {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) return text;

    const index = text.toLowerCase().indexOf(trimmedSearch.toLowerCase());

    if (index === -1) return text;

    return (
      <>
        {text.slice(0, index)}
        <mark>{text.slice(index, index + trimmedSearch.length)}</mark>
        {text.slice(index + trimmedSearch.length)}
      </>
    );
  }

  const results = Object.entries(locations).filter(([, location]) =>
    location.title?.trim().toLowerCase().includes(query.trim().toLowerCase()),
  );

  function handleSearch() {
    if (results.length > 0) {
      onSelect(results[0][0]);
      setQuery("");
    }
  }

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search a room or location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          type="button"
          className="search-button"
          onClick={handleSearch}
          aria-label="Search"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </button>
      </div>

      {query.trim() && (
        <div className="search-results">
          {results.length > 0 ? (
            results.slice(0, 6).map(([id, location]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelect(id);
                  setQuery("");
                }}
              >
                <span className="result-title">
                  {highlightMatch(location.title, query)}
                </span>

                {location.building === "Outside" || location.building === "Canteen" ? (
                  <span className="result-details">
                    {location.building}
                  </span>
                ) : (
                  <span className="result-details">
                    {location.building} • Floor {location.floor}
                  </span>
                )}
              </button>
            ))
          ) : (
            <p>No locations found.</p>
          )}
        </div>
      )}
    </div>
  );
}
