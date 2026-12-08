import descriptions from "../locationDescriptions";

const sr1Floor2 = {
  "B1-F2-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F2-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F2-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 55.0, y: 81.2 },
    buildingMap: { x: 4.8, y: 33.2 },
  },

  "B1-F2-ROOM-200": {
    locationType: "facility",
    title: "Room 200 (Audio-Visual Room)",
    description: descriptions["audio-visual-room"].description,
    map: { x: 59.2, y: 89.1 },
    buildingMap: { x: 21.5, y: 81.4 },
  },

  "B1-F2-ROOM-201": {
    locationType: "classroom",
    title: "Room 201",
    description: descriptions["classroom"].description,
    map: { x: 64.4, y: 82.1 },
    buildingMap: { x: 42.3, y: 39.0 },
  },

  "B1-F2-ROOM-202": {
    locationType: "classroom",
    title: "Room 202",
    description: descriptions["classroom"].description,
    map: { x: 64.4, y: 77.7 },
    buildingMap: { x: 42.3, y: 12.4 },
  },

  "B1-F2-ROOM-203": {
    locationType: "classroom",
    title: "Room 203",
    description: descriptions["classroom"].description,
    map: { x: 72.1, y: 82.1 },
    buildingMap: { x: 73.1, y: 39.0 },
  },

  "B1-F2-ROOM-204": {
    locationType: "classroom",
    title: "Room 204",
    description: descriptions["classroom"].description,
    map: { x: 72.1, y: 77.7 },
    buildingMap: { x: 73.1, y: 12.4 },
  },

  "B1-F2-FACULTY-ROOM": {
    locationType: "faculty",
    title: "Faculty Room",
    description: descriptions["faculty"].description,
    map: { x: 56.3, y: 84.7 },
    buildingMap: { x: 9.9, y: 54.8 },
  },
};

export default sr1Floor2;
