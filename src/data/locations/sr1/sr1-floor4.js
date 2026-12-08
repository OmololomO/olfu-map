import descriptions from "../locationDescriptions";

const sr1Floor4 = {
  "B1-F4-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F4-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F4-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 55.0, y: 81.2 },
    buildingMap: { x: 4.8, y: 33.2 },
  },

  "B1-F4-ROOM-400": {
    locationType: "laboratory",
    title: "Room 400 (Criminology Laboratory)",
    description: descriptions["criminology-laboratory"].description,
    map: { x: 57.4, y: 88.3 },
    buildingMap: { x: 14.3, y: 76.6 },
  },

  "B1-F4-ROOM-401": {
    locationType: "classroom",
    title: "Room 401",
    description: descriptions["classroom"].description,
    map: { x: 64.4, y: 82.1 },
    buildingMap: { x: 42.3, y: 39.0 },
  },

  "B1-F4-ROOM-402": {
    locationType: "classroom",
    title: "Room 402",
    description: descriptions["classroom"].description,
    map: { x: 64.4, y: 77.7 },
    buildingMap: { x: 42.3, y: 12.4 },
  },

  "B1-F4-ROOM-403": {
    locationType: "laboratory",
    title: "Room 403 (Experimental Laboratory)",
    description: descriptions["experimental-laboratory"].description,
    map: { x: 72.1, y: 82.1 },
    buildingMap: { x: 73.1, y: 39.0 },
  },

  // This is Criminology Stock Room, might be not a good idea to put in public map, but for now, we will put it here.
  // "B1-F4-ROOM-404": {
  //   locationType: "classroom",
  //   title: "Room 404",
  //   description: descriptions["classroom"].description,
  //   map: { x: 72.1, y: 77.7 },
  //   buildingMap: { x: 73.1, y: 12.4 },
  // },

  "B1-F4-FACULTY-ROOM": {
    locationType: "facility",
    title: "Dark Room",
    description: descriptions["dark-room"].description,
    map: { x: 56.3, y: 84.7 },
    buildingMap: { x: 9.9, y: 54.8 },
  },
};

export default sr1Floor4;
