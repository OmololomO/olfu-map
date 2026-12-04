import descriptions from "./locationDescriptions";

const locations = {
  "OUT-F1-COURT": {
    locationType: "facility",
    title: "Court",
    description: descriptions["court"].description,
    floor: 1,
    map: { x: 68.7, y: 70.3 },
  },

  "OUT-F1-CANTEEN": {
    locationType: "food",
    title: "Canteen",
    description: descriptions["canteen"].description,
    floor: 1,
    map: { x: 90.1, y: 83.9 },
  },
};

export default locations;
