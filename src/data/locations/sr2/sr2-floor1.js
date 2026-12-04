import descriptions from "../locationDescriptions";

const sr2Floor1 = {
  "B2-F1-LIBRARY": {
    locationType: "facility",
    title: "Library",
    description: descriptions["library"].description,
    floor: 1,
    map: { x: 77.1, y: 53.4 },
  },

  "B2-F1-DISCUSSION-ROOM-1": {
    locationType: "facility",
    title: "Discussion Room 1",
    description: descriptions["discussion-room"].description,
    floor: 1,
    map: { x: 92.8, y: 52.1 },
  },

  "B2-F1-DISCUSSION-ROOM-2": {
    locationType: "facility",
    title: "Discussion Room 2",
    description: descriptions["discussion-room"].description,
    floor: 1,
    map: { x: 92.8, y: 53.5 },
  },

  "B2-F1-STACK-ROOM": {
    locationType: "facility",
    title: "Stack Room",
    description: descriptions["stack-room"].description,
    floor: 1,
    map: { x: 61.9, y: 52.9 },
  },

  "B2-F1-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    floor: 1,
    map: { x: 93.9, y: 61.8 },
  },

  "B2-F1-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    floor: 1,
    map: { x: 91.9, y: 61.8 },
  },
};

export default sr2Floor1;