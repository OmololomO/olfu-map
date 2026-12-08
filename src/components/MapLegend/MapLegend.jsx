import { useState } from "react";
import "./MapLegend.css";

function FacilityIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-7h6v7M9 9h.01M15 9h.01" />
    </svg>
  );
}

function RoomIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 21h14M7 21V3h10v18" />
      <path d="M14 12h.01" />
    </svg>
  );
}

export default function MapLegend() {
  const [isOpen, setIsOpen] = useState(true);

  const legendItems = [
    {
      label: "Navigation Point",
      className: "legend-navigation",
      type: "navigation",
    },
    { label: "Faculty", className: "legend-faculty", type: "room" },
    { label: "Facilities", className: "legend-facility", type: "facility" },
    { label: "Restrooms", className: "legend-restroom", type: "room" },
    { label: "Elevators", className: "legend-elevator", type: "room" },
    { label: "Classrooms", className: "legend-classroom", type: "room" },
    { label: "Laboratories", className: "legend-laboratory", type: "room" },
    { label: "Food", className: "legend-food", type: "room" },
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
            <span className={`legend-marker ${item.className}`}>
              {item.type === "facility" && <FacilityIcon />}
              {item.type === "room" && <RoomIcon />}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
