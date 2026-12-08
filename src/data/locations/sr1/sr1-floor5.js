import descriptions from "../locationDescriptions";

const sr1Floor5 = {
  "B1-F5-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F5-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F5-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 55.0, y: 81.2 },
    buildingMap: { x: 4.8, y: 33.2 },
  },

  "B1-F5-ROOM-500": {
    locationType: "laboratory",
    title: "Room 500",
    description: descriptions["none"].description,
    map: { x: 57.4, y: 88.3 },
    buildingMap: { x: 14.3, y: 76.6 },
  },

  "B1-F5-ROOM-501": {
    locationType: "classroom",
    title: "Room 501",
    description: descriptions["classroom"].description,
    map: { x: 64.4, y: 82.1 },
    buildingMap: { x: 42.3, y: 39.0 },
  },

  "B1-F5-ROOM-502": {
    locationType: "facility",
    title: "Room 502 (Hotel Room)",
    description: descriptions["hotel-room"].description,
    map: { x: 64.4, y: 77.7 },
    buildingMap: { x: 42.3, y: 12.4 },
  },

  "B1-F5-ROOM-503": {
    locationType: "classroom",
    title: "Room 503",
    description: descriptions["classroom"].description,
    map: { x: 72.1, y: 82.1 },
    buildingMap: { x: 73.1, y: 39.0 },
  },

  "B1-F5-ROOM-504": {
    locationType: "laboratory",
    title: "Room 504 (Kitchen Laboratory)",
    description: descriptions["kitchen-laboratory"].description,
    map: { x: 72.1, y: 77.7 },
    buildingMap: { x: 73.1, y: 12.4 },
  },

  "B1-F5-MOCK-TRAVEL-ROOM": {
    locationType: "facility",
    title: "Mock Travel Room",
    description: descriptions["mock-travel-room"].description,
    map: { x: 56.3, y: 84.7 },
    buildingMap: { x: 9.9, y: 54.8 },
  },
};

export default sr1Floor5;
