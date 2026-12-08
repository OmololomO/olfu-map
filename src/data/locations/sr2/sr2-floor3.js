import descriptions from "../locationDescriptions";

const sr2Floor3 = {
  "B2-F3-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 93.9, y: 61.8 },
    buildingMap: { x: 97.6, y: 86.5 },
  },

  "B2-F3-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 91.9, y: 61.8 },
    buildingMap: { x: 92.5, y: 86.5 },
  },

  "B2-F3-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 93.5, y: 57.4 },
    buildingMap: { x: 96.7, y: 50.0 },
  },

  "B2-F3-ROOM-301": {
    locationType: "laboratory",
    title: "Room 301 (Anatomy & Physiology Laboratory 1)",
    description: descriptions["anatomy-physiology-laboratory"].description,
    map: { x: 66.1, y: 52.8 },
    buildingMap: { x: 23.6, y: 13.0 },
  },

  "B2-F3-ROOM-303": {
    locationType: "laboratory",
    title: "Room 303 (Pharmacy Laboratory 1)",
    description: descriptions["pharmacy-laboratory"].description,
    map: { x: 88.9, y: 52.8 },
    buildingMap: { x: 84.3, y: 13.0 },
  },

  "B2-F3-ROOM-304": {
    locationType: "laboratory",
    title: "Room 304 (Chemical Laboratory 1)",
    description: descriptions["chemical-laboratory"].description,
    map: { x: 86.4, y: 59.2 },
    buildingMap: { x: 77.7, y: 65.0 },
  },

  "B2-F3-ROOM-305": {
    locationType: "laboratory",
    title: "Room 305 (Chemical Laboratory 2)",
    description: descriptions["chemical-laboratory"].description,
    map: { x: 81.8, y: 59.2 },
    buildingMap: { x: 65.4, y: 65.0 },
  },

  "B2-F3-MEETING-ROOM": {
    locationType: "facility",
    title: "Meeting Room",
    description: descriptions["meeting-room"].description,
    map: { x: 81.4, y: 52.8 },
    buildingMap: { x: 64.3, y: 13.0 },
  },

  "B2-F3-FACULTY-ROOM": {
    locationType: "faculty",
    title: "Faculty Room",
    description: descriptions["faculty"].description,
    map: { x: 77.5, y: 52.8 },
    buildingMap: { x: 54.0, y: 13.0 },
  },

  "B2-F3-CSR": {
    locationType: "facility",
    title: "Chemical Storage Room",
    description: descriptions["chemical-storage-room"].description,
    map: { x: 73.9, y: 52.8 },
    buildingMap: { x: 44.4, y: 13.0 },
  },
};

export default sr2Floor3;
