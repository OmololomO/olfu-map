import descriptions from "../locationDescriptions";

const sr1Floor3 = {
  "B1-F3-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    floor: 3,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F3-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    floor: 3,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },
  
  "B1-F3-ROOM-300": {
    locationType: "classroom",
    title: "Room 300",
    description: descriptions["audio-visual-room"].description,
    floor: 3,
    map: { x: 57.4, y: 88.3 },
    buildingMap: { x: 15.9, y: 7.6 },
  },
  
  "B1-F3-ROOM-301": {
    locationType: "classroom",
    title: "Room 301",
    description: descriptions["classroom"].description,
    floor: 3,
    map: { x: 64.4, y: 82.1 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F3-ROOM-302": {
    locationType: "classroom",
    title: "Room 302",
    description: descriptions["classroom"].description,
    floor: 3,
    map: { x: 64.4, y: 77.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F3-ROOM-303": {
    locationType: "classroom",
    title: "Room 303",
    description: descriptions["classroom"].description,
    floor: 3,
    map: { x: 72.1, y: 82.1 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F3-ROOM-304": {
    locationType: "laboratory",
    title: "Room 304 (Experimental Laboratory)",
    description: descriptions["experimental-laboratory"].description,
    floor: 3,
    map: { x: 72.1, y: 77.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F3-FACULTY-ROOM": {
    locationType: "faculty",
    title: "Faculty Room",
    description: descriptions["faculty"].description,
    floor: 3,
    map: { x: 56.3, y: 84.7 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

};

export default sr1Floor3;
