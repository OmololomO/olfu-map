import descriptions from "../locationDescriptions";

const sr2Floor2 = {
  "B2-F2-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 93.9, y: 61.8 },
    buildingMap: { x: 97.6, y: 86.5 },
  },

  "B2-F2-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 91.9, y: 61.8 },
    buildingMap: { x: 92.5, y: 86.5 },
  },

  "B2-F2-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 93.5, y: 57.4 },
    buildingMap: { x: 96.7, y: 50.0 },
  },

  "B2-F2-ROOM-201": {
    locationType: "classroom",
    title: "Room 201 (Lecture & Demonstration Room A)",
    description: descriptions["classroom"].description,
    map: { x: 66.0, y: 52.8 },
    buildingMap: { x: 23.3, y: 13.0 },
  },

  "B2-F2-ROOM-202": {
    locationType: "laboratory",
    title: "Room 202 (Virtual Laboratory)",
    description: descriptions["virtual-laboratory"].description,
    map: { x: 77.6, y: 52.8 },
    buildingMap: { x: 54.2, y: 13.0 },
  },

  "B2-F2-ROOM-203": {
    locationType: "classroom",
    title: "Room 203 (Lecture & Demonstration Room B)",
    description: descriptions["classroom"].description,
    map: { x: 88.9, y: 52.8 },
    buildingMap: { x: 84.3, y: 13.0 },
  },

  "B2-F2-FACULTY": {
    locationType: "faculty",
    title: "Faculty Room",
    description: descriptions["faculty"].description,
    map: { x: 81.0, y: 56.3 },
    buildingMap: { x: 63.3, y: 41.4 },
  },
};

export default sr2Floor2;
