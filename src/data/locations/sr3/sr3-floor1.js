import descriptions from "../locationDescriptions";

const sr3Floor1 = {
  "B3-F1-AUDITORIUM": {
    locationType: "facility",
    title: "Auditorium",
    description: descriptions["auditorium"].description,
    map: { x: 77.1, y: 39.7 },
    buildingMap: { x: 50.2, y: 23.8 },
  },

  "B3-F1-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 66.5, y: 47.3 },
    buildingMap: { x: 21.4, y: 86.6 },
  },

  "B3-F1-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 90.1, y: 47.1 },
    buildingMap: { x: 85.6, y: 85.9 },
  },
  
  "B3-F1-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 66.8, y: 45.0 },
    buildingMap: { x: 21.9, y: 69.0 },
  },

  "B3-F1-HEALTH-WELLNESS-CENTER": {
    locationType: "facility",
    title: "Health & Wellness Center",
    description: descriptions["health-wellness-center"].description,
    map: { x: 69.2, y: 45.8 },
    buildingMap: { x: 28.7, y: 74.2 },
  },

  "B3-F1-DISCIPLINE-OFFICE": {
    locationType: "facility",
    title: "Discipline Office",
    description: descriptions["discipline-office"].description,
    map: { x: 71.5, y: 44.6 },
    buildingMap: { x: 35.0, y: 64.3 },
  },

  "B3-F1-CENTER-FOR-GUIADANCE-SERVICES": {
    locationType: "facility",
    title: "Center for Guidance Services",
    description: descriptions["center-for-guidance-services"].description,
    map: { x: 74.2, y: 45.8 },
    buildingMap: { x: 42.3, y: 74.2 },
  },

  "B3-F1-ACCREDITATION-ROOM": {
    locationType: "facility",
    title: "Accreditation Room",
    description: descriptions["accreditation-room"].description,
    map: { x: 76.8, y: 44.6 },
    buildingMap: { x: 49.4, y: 64.3 },
  },

  "B3-F1-PROGRAM-HEAD-OFFICE": {
    locationType: "facility",
    title: "Program Head Office",
    description: descriptions["program-head-office"].description,
    map: { x: 80.8, y: 47.2 },
    buildingMap: { x: 60.3, y: 85.8 },
  },

  "B3-F1-CONFERENCE-ROOM": {
    locationType: "facility",
    title: "Conference Room",
    description: descriptions["conference-room"].description,
    map: { x: 81.0, y: 44.6 },
    buildingMap: { x: 60.8, y: 64.3 },
  },
};

export default sr3Floor1;
