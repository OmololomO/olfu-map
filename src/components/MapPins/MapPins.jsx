import "./MapPins.css";

export default function MapPins({
  scenes,
  locations = {},
  mainBuildings,
  activeId,
  floor,
  building,
  zoom,
  scenePinMinZoom = 0, // scene pins only show at this zoom or higher (0 = always)
  locationPinMinZoom = 0,
  locationPinLabelMinZoom = locationPinMinZoom,
  locationFilter = "all", // "all" or a locationType value from locationTypes.js
  dragged,
  onPinClick,
  onLocationClick,
  onBuildingClick,
  devMode = false,
}) {

  // Pins for panoramas (scenes)
  const scenePins = Object.entries(scenes).map(([id, s]) => {
    if (!devMode && zoom < scenePinMinZoom) return null;
    if (s.floor !== floor) return null;

    // Show only the selected building's scenes
    if (
      building !== "Outside" &&
      building !== "Canteen" &&
      s.building !== building
    ) {
      return null;
    }

    // Use the correct position for the current map
    const pinPosition =
      building === "Outside" || building === "Canteen" ? s.map : s.buildingMap;

    if (!pinPosition) return null;

    return (
      <button
        key={`scene-${id}`}
        type="button"
        className={`pin ${id === activeId ? "active" : ""}`}
        style={{
          left: `${pinPosition.x}%`,
          top: `${pinPosition.y}%`,
          transform: `translate(-50%, -50%) scale(${1 / zoom})`,
        }}
        title={devMode ? id : undefined}
        onClick={() => {
          if (!dragged.current) onPinClick(id);
        }}
      >
        {/* DEVELOPER MODE: label every scene pin with its ID */}
        {devMode && <span className="dev-pin-label">{id}</span>}
      </button>
    );
  });

  // Pins for locations
  const locationPins = Object.entries(locations).map(([id, loc]) => {
    if (loc.floor !== floor || !loc.map) return null;

    if (locationFilter !== "all" && loc.locationType !== locationFilter) return null;
    
    if (zoom < locationPinMinZoom && loc.building !== "Outside") {
      return null
    }
    
    if (
      building !== "Outside" &&
      building !== "Canteen" &&
      loc.building !== building
    ) {
      return null;
    }

    const cleanTitle = loc.title?.trim();
    const isFacility = loc.locationType === "facility";
    // Use the correct position for the current map
    const pinPosition =
      building === "Outside" || building === "Canteen" ? loc.map : loc.buildingMap;

    if (!pinPosition) return null;

    return (
      <button
        key={`location-${id}`}
        type="button"
        className={`location-marker ${loc.locationType}-marker`}
        style={{
          left: `${pinPosition.x}%`,
          top: `${pinPosition.y}%`,
          transform: `translate(-50%, -50%) scale(${1 / zoom})`,
        }}
        title={cleanTitle || undefined}
        onClick={() => {
          if (!dragged.current) onLocationClick?.(id, loc);
        }}
      >
        <span className="location-icon">
          {isFacility ? (
            <svg
              viewBox="0 0 24 24"
              width="23"
              height="23"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21h18M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-7h6v7M9 9h.01M15 9h.01" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              width="23"
              height="23"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 21h14M7 21V3h10v18" />
              <path d="M14 12h.01" />
            </svg>
          )}
        </span>

        <span className={`location-label ${zoom >= locationPinLabelMinZoom ? "show" : ""}`}>
          <span className="location-name">{cleanTitle || id}</span>
        </span>

      </button>
    );
  });

  const mainBuildingPins = Object.entries(mainBuildings).map(([id, b]) => {
    if (devMode) return null;
    if (zoom >= locationPinMinZoom) return null;
    if (floor > b.topFloor) return null;

    const pinPosition = b.map;
    if (!pinPosition) return null;

    return (
      <button
        key={`building-${id}`}
        type="button"
        className="building-pin"
        style={{
          left: `${pinPosition.x}%`,
          top: `${pinPosition.y}%`,
          transform: `translate(-50%, -50%) scale(${1 / zoom})`,
        }}
        title={b.title}
        onClick={() => {
          if (!dragged.current) onBuildingClick?.(id, b);
        }}
      >
        <span className="building-icon">
          <svg
              viewBox="0 0 24 24"
              width="23"
              height="23"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21h18M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-7h6v7M9 9h.01M15 9h.01" />
            </svg>
        </span>
        <span className="building-label">
          <span className="building-name">{b.title}</span>
        </span>
      </button>
    );
  });

  return (
    <>
      {scenePins}
      {locationPins}
      {mainBuildingPins}
    </>
  );
}