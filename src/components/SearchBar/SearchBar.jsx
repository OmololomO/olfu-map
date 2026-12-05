import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({
  locations = {},
  mainBuildings = {},
  onSelect,
  onSelectBuilding,
}) {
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

  const searchText = query.trim().toLowerCase();
  const matches = (title) => title?.trim().toLowerCase().includes(searchText);

  // Buildings first (typing "SR1" should find the building before its rooms), then locations.
  // Each result has the same shape, so the list below can draw them the same way.
  const results = [
    ...Object.entries(mainBuildings)
      .filter(([, building]) => matches(building.title))
      .map(([id, building]) => ({
        key: `building-${id}`,
        id,
        kind: "building",
        title: building.title,
        details: "Building", // buildings have no floor or building of their own
      })),

    ...Object.entries(locations)
      .filter(([, location]) => matches(location.title) || matches(location.building))
      .map(([id, location]) => ({
        key: `location-${id}`,
        id,
        kind: "location",
        title: location.title,
        details:
          location.building === "Outside" || location.building === "Canteen"
            ? location.building
            : `${location.building} • Floor ${location.floor}`,
      })),
  ];

  function choose(result) {
    if (result.kind === "building") {
      onSelectBuilding?.(result.id);
    } else {
      onSelect?.(result.id);
    }
    setQuery("");
  }

  function handleSearch() {
    if (results.length > 0) choose(results[0]);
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
            results.map((result) => (
              <button key={result.key} type="button" onClick={() => choose(result)}>
                <span className="result-title">
                  {highlightMatch(result.title, query)}
                </span>

                <span className="result-details">{result.details}</span>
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