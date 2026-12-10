import { useEffect, useRef, useState } from "react";
import { ButtonGroup, Button } from "react-bootstrap";
import "./App.css";

// Components
import PanoViewer from "./components/PanoView/PanoViewer";
import MapViewer from "./components/MapView/MapViewer";
import InfoCard from "./components/InfoCard/InfoCard";
import MiniMap from "./components/MiniMap/MiniMap";
import MapLegend from "./components/MapLegend/MapLegend";
import SearchBar from "./components/SearchBar/SearchBar";
import LocationFilter from "./components/LocationFilter/LocationFilter";

// Datas
import scenes from "./data/scenes";
import locations from "./data/locations";
import mainBuildings from "./data/mainBuildings";
import { FLOOR_MAPS, BUILDING_MAPS } from "./data/floors";
import { LOCATION_TYPES } from "./data/locations/locationTypes";

function App() {
  const [sceneId, setSceneId] = useState("GT-02"); // Current Scene(Starting at Scene ID 1)
  const [view, setView] = useState("map"); // Starting View("tour" or "map")
  const [floor, setFloor] = useState(1); // Current Floor
  const [mapBuilding, setMapBuilding] = useState("Outside");
  const [mapFocus, setMapFocus] = useState(null);
  const [selectedInfo, setSelectedInfo] = useState(null);
  const [devMode, setDevMode] = useState(false);
  const [locationFilter, setLocationFilter] = useState("all");
  const [showOutsideMinimap, setShowOutsideMinimap] = useState(false);

  const info = selectedInfo?.sceneId === sceneId ? selectedInfo : null;
  const currentBuilding = scenes[sceneId]?.building;
  const minimapBuilding = showOutsideMinimap ? "Outside" : currentBuilding;
  const activeMapBuilding = view === "map" ? mapBuilding : minimapBuilding;
  const lastMapView = useRef(null);
  const mapSrc = BUILDING_MAPS[activeMapBuilding]?.[floor] || FLOOR_MAPS[floor];

  // Load Floor Maps on component startup
  useEffect(() => {
    Object.values(FLOOR_MAPS).forEach((src) => {
      new Image().src = src;
    });
  }, []);

  // Change floor when sceneId changes
  useEffect(() => {
    const sceneFloor = scenes[sceneId]?.floor;
    if (sceneFloor) setFloor(sceneFloor);
    setShowOutsideMinimap(false);
  }, [sceneId]);

  // Go To Scene In Tour Mode
  function goToScene(id) {
    setSceneId(id);
    setSelectedInfo(null);
    setMapFocus(null);
    setShowOutsideMinimap(false);
    setView("tour");
  }

  // Go To Map & Focus View on Location
  function focusLocationOnMap(id) {
    const location = locations[id];
    if (!location?.map) return;
    setFloor(location.floor);
    setView("map");
    setMapFocus({ x: location.map.x, y: location.map.y, zoom: 5 });
    setSelectedInfo({
      title: location.title,
      description: location.description,
    });
  }

  function focusLocationOnTour(id) {
    const location = locations[id];
    if (!location) return;

    const isInside =
      activeMapBuilding !== "Outside" && activeMapBuilding !== "Canteen";
    const coords =
      isInside && location.buildingMap ? location.buildingMap : location.map;
    if (!coords) return;

    setFloor(location.floor);
    setView("tour");
    setMapFocus({ x: coords.x, y: coords.y, zoom: 5 });
    setSelectedInfo({
      title: location.title,
      description: location.description,
    });
  }

  function focusBuilding(id) {
    const building = mainBuildings[id];
    if (!building?.map) return;
    setView("map");
    setMapFocus({ x: building.map.x, y: building.map.y, zoom: 4 });
  }

  return (
    <div className="d-flex flex-column vh-100">
      {/* Navigation Bar */}
      <header className="app-nav d-flex align-items-center justify-content-between px-3">
        {/* Website Logo & Name */}
        <div className="d-flex align-items-center">
          <img src="/fatimap-logo.png" alt="" height="52" />
          <span className="brand fs-5">FATIMAP</span>
        </div>

        {/* Tour/Map Buttons */}
        <ButtonGroup size="sm" className="brand">
          {import.meta.env.DEV && (
            <Button
              variant={devMode ? "warning" : "outline-light"}
              onClick={() => setDevMode((prev) => !prev)}
            >
              {devMode ? "Dev Mode: ON" : "Dev Mode: OFF"}
            </Button>
          )}
          <Button
            variant={view === "map" ? "light" : "outline-light"}
            onClick={() => {
              const saved = lastMapView.current;
              setMapBuilding("Outside");

              // reopen where you left off, if that was the same map
              if (
                saved &&
                saved.building === "Outside" &&
                saved.floor === floor
              ) {
                setMapFocus({
                  x: saved.view.centerX * 100, // the hook stores the center as 0 to 1, focus wants percent
                  y: saved.view.centerY * 100,
                  zoom: saved.view.zoom,
                  isInstant: true,
                });
              } else {
                setMapFocus(null);
              }
              setView("map");
            }}
          >
            Map
          </Button>

          <Button
            variant={view === "tour" ? "light" : "outline-light"}
            onClick={() => setView("tour")}
          >
            Tour
          </Button>
        </ButtonGroup>
      </header>

      {/* Main Content(Tour/Map) */}
      <main className="stage">
        {view === "tour" ? (
          <>
            <div className="pano" onPointerUp={() => setSelectedInfo(null)}>
              <PanoViewer
                sceneId={sceneId}
                onSceneChange={setSceneId}
                onInfoClick={setSelectedInfo}
              />
            </div>

            <InfoCard scene={scenes[sceneId]} info={info} />

            <MiniMap
              scenes={scenes}
              locations={locations}
              mainBuildings={mainBuildings}
              floor={floor}
              building={minimapBuilding}
              mapSrc={mapSrc}
              onFloorChange={setFloor}
              startingSceneID={sceneId}
              onPinClick={goToScene}
              onLocationClick={focusLocationOnTour}
              devMode={devMode}
              focus={mapFocus}
              onExitBuildingFloor={() => setShowOutsideMinimap(true)}
            />
          </>
        ) : (
          <MapViewer
            scenes={scenes}
            locations={locations}
            mainBuildings={mainBuildings}
            floor={floor}
            building={activeMapBuilding}
            mapSrc={mapSrc}
            onFloorChange={setFloor}
            startingSceneID={sceneId}
            onPinClick={goToScene}
            onLocationClick={focusLocationOnMap}
            onBuildingClick={focusBuilding}
            devMode={devMode}
            focus={mapFocus}
            locationFilter={locationFilter}
            onMapPress={() => setSelectedInfo(null)}
            onLeave={(info) => {
              lastMapView.current = info;
            }}
          />
        )}

        {selectedInfo && !selectedInfo.sceneId && (
          <InfoCard info={selectedInfo} />
        )}

        <div className="map-toolbar">
          <SearchBar
            locations={locations}
            mainBuildings={mainBuildings}
            onSelect={focusLocationOnMap}
            onSelectBuilding={focusBuilding}
          />
          {view === "map" && (
            <LocationFilter
              types={LOCATION_TYPES}
              selected={locationFilter}
              onChange={setLocationFilter}
            />
          )}
        </div>

        {view === "map" && <MapLegend />}
      </main>
    </div>
  );
}

export default App;
