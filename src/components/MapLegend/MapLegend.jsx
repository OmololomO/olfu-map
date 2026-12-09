import { useState } from "react";
import "./MapLegend.css";

export default function MapLegend() {
  const [isOpen, setIsOpen] = useState(true);

  const legendItems = [
    { label: "Navigation Point", className: "legend-navigation" },
    { label: "Faculty", className: "legend-faculty" },
    { label: "Facilities", className: "legend-facility" },
    { label: "Restrooms", className: "legend-restroom" },
    { label: "Elevators", className: "legend-elevator" },
    { label: "Classrooms", className: "legend-classroom" },
    { label: "Laboratories", className: "legend-laboratory" },
    { label: "Food", className: "legend-food" },
  ];

  return (
    <div className="map-legend">
      <button
        type="button"
        className="legend-header"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span>Map Legend</span>
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      <div className={`legend-content ${isOpen ? "open" : "closed"}`}>
        {legendItems.map((item) => (
          <div className="legend-item" key={item.label}>
            <span className={`legend-marker ${item.className}`}></span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
