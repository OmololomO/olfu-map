import descriptions from "../locationDescriptions";

const sr2Floor1 = {
  "B2-F1-LIBRARY": {
    locationType: "facility",
    title: "Library",
    description: descriptions["library"].description,
    map: { x: 77.1, y: 53.4 },
    buildingMap: { x: 52.9, y: 17.8 },
  },

  "B2-F1-DISCUSSION-ROOM-1": {
    locationType: "facility",
    title: "Discussion Room 1",
    description: descriptions["discussion-room"].description,
    map: { x: 92.8, y: 52.1 },
    buildingMap: { x: 94.7, y: 7.3 },
  },

  "B2-F1-DISCUSSION-ROOM-2": {
    locationType: "facility",
    title: "Discussion Room 2",
    description: descriptions["discussion-room"].description,
    map: { x: 92.8, y: 53.5 },
    buildingMap: { x: 94.7, y: 18.6 },
  },

  "B2-F1-STACK-ROOM": {
    locationType: "facility",
    title: "Stack Room",
    description: descriptions["stack-room"].description,
    map: { x: 61.9, y: 52.9 },
    buildingMap: { x: 12.4, y: 13.8 },
  },

  "B2-F1-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 93.9, y: 61.8 },
    buildingMap: { x: 97.6, y: 86.5 },
  },

  "B2-F1-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 91.9, y: 61.8 },
    buildingMap: { x: 92.5, y: 86.5 },
  },

  "B2-F1-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 93.5, y: 57.4 },
    buildingMap: { x: 96.7, y: 50.0 },
  },
};

export default sr2Floor1;
