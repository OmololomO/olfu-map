import descriptions from "../locationDescriptions";

const sr1Floor5 = {
  "B1-F5-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    floor: 5,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F5-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    floor: 5,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },
  
  "B1-F5-ROOM-500": {
    locationType: "laboratory",
    title: "Room 500",
    description: descriptions["none"].description,
    floor: 5,
    map: { x: 57.4, y: 88.3 },
    buildingMap: { x: 15.9, y: 7.6 },
  },
  
  "B1-F5-ROOM-501": {
    locationType: "classroom",
    title: "Room 501",
    description: descriptions["classroom"].description,
    floor: 5,
    map: { x: 64.4, y: 82.1 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F5-ROOM-502": {
    locationType: "facility",
    title: "Room 502 (Hotel Room)",
    description: descriptions["hotel-room"].description,
    floor: 5,
    map: { x: 64.4, y: 77.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F5-ROOM-503": {
    locationType: "classroom",
    title: "Room 503",
    description: descriptions["classroom"].description,
    floor: 5,
    map: { x: 72.1, y: 82.1 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F5-ROOM-504": {
    locationType: "laboratory",
    title: "Room 504 (Kitchen Laboratory)",
    description: descriptions["kitchen-laboratory"].description,
    floor: 5,
    map: { x: 72.1, y: 77.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F5-MOCK-TRAVEL-ROOM": {
    locationType: "facility",
    title: "Mock Travel Room",
    description: descriptions["mock-travel-room"].description,
    floor: 5,
    map: { x: 56.3, y: 84.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

};

export default sr1Floor5;
