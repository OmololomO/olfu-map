import { useEffect, useRef } from "react";
import usePanZoom from "../../utils/usePanZoom";
import MapPins from "../MapPins/MapPins";
import "./MapViewer.css";
import FloorControls from "../FloorControls/FloorControls";
import { FLOORS, MAP, FLOOR_MAPS, BUILDING_MAPS } from "../../data/floors";

export default function MapViewer({
  scenes,
  locations,
  mainBuildings,
  floor,
  building,
  onFloorChange,
  startingSceneID,
  onPinClick,
  onLocationClick,
  onBuildingClick,
  devMode,
  focus,
  mapSrc = FLOOR_MAPS[floor],
  locationFilter = "all",
  onMapPress,
  onLeave,
}) {
  const { viewportRef, contentRef, contentStyle, view, dragged, bind, zoomBy, focusOn } =
    usePanZoom({
      zoomOutLimit: 1,
      zoomInLimit: 10,
      startZoom: 1,
      panLimit: "to-center",
      centeredPin: scenes[startingSceneID]?.map,
    });

  const availableFloors = BUILDING_MAPS[building]
    ? Object.keys(BUILDING_MAPS[building]).map(Number)
    : FLOORS;

  useEffect(() => {
    if (focus) focusOn({ x: focus.x, y: focus.y }, focus.zoom, focus.isInstant);
  }, [focus]);

  const latest = useRef({ view, floor, building });
  useEffect(() => {
    latest.current = { view, floor, building };   // always the newest values
  });
  useEffect(() => () => onLeave?.(latest.current), []);   // runs once, when the map is removed

  return (
    <div className="map-viewer">
      <div
        ref={viewportRef}
        className="map-viewport"
        {...bind}
        onPointerDown={(e) => {
          bind.onPointerDown(e);
          onMapPress?.();
        }}
      >
        <div ref={contentRef} className="map-content" style={contentStyle}>
          {view.zoom < 2 ? (
            <img
              src={MAP}
              alt={`Zoomed campus map`}
              draggable={false}
            />
          ) : (
            <img
              src={mapSrc}
              alt={`Campus map, floor ${floor}`}
              draggable={false}
              onClick={(e) => {
                if (!e.altKey) return;

                const x = (e.nativeEvent.offsetX / e.target.clientWidth) * 100;
                const y = (e.nativeEvent.offsetY / e.target.clientHeight) * 100;

                console.log(`map: { x: ${x.toFixed(1)}, y: ${y.toFixed(1)} },`);
              }}
            />
          )}

          <MapPins
            scenes={scenes}
            locations={locations}
            floor={floor}
            mainBuildings={mainBuildings}
            building={building}
            zoom={view.zoom}
            scenePinMinZoom={3}
            locationPinMinZoom={2}
            locationFilter={locationFilter}
            dragged={dragged}
            onPinClick={onPinClick}
            onLocationClick={onLocationClick}
            onBuildingClick={onBuildingClick}
            devMode={devMode}
          />
        </div>
      </div>

      <div className="map-zoom">
        <button onClick={() => zoomBy(1.4)}>+</button>
        <button onClick={() => zoomBy(1 / 1.4)}>−</button>
      </div>

      <div className="map-floor-controls">
        <FloorControls
          floors={availableFloors}
          currentFloor={floor}
          onChange={onFloorChange}
        />
      </div>
    </div>
  );
}
