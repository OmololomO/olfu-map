import descriptions from "../locationDescriptions";

const sr2Floor4 = {
  "B2-F4-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 93.9, y: 61.8 },
    buildingMap: { x: 97.6, y: 86.5 },
  },

  "B2-F4-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 91.9, y: 61.8 },
    buildingMap: { x: 92.5, y: 86.5 },
  },

  "B2-F4-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 93.5, y: 57.4 },
    buildingMap: { x: 96.7, y: 50.0 },
  },

  "B2-F4-ROOM-403": {
    locationType: "laboratory",
    title: "Room 403 (Pharmacy Laboratory 1)",
    description: descriptions["pharmacy-laboratory"].description,
    map: { x: 88.9, y: 52.8 },
    buildingMap: { x: 84.3, y: 13.0 },
  },

  "B2-F4-ROOM-404": {
    locationType: "laboratory",
    title: "Room 404 (Pharmacy Laboratory 2)",
    description: descriptions["pharmacy-laboratory"].description,
    map: { x: 86.4, y: 59.2 },
    buildingMap: { x: 77.7, y: 65.0 },
  },

  "B2-F4-ROOM-405": {
    locationType: "laboratory",
    title: "Room 405 (Physical Science Laboratory)",
    description: descriptions["physical-science-laboratory"].description,
    map: { x: 81.8, y: 59.2 },
    buildingMap: { x: 65.4, y: 65.0 },
  },

  "B2-F4-SRFCHAG": {
    locationType: "facility",
    title: "Stock Room for Chemical & Glassware",
    description: descriptions["none"].description,
    map: { x: 81.5, y: 52.8 },
    buildingMap: { x: 64.6, y: 13.0 },
  },

  "B2-F4-STOCK-SSALFR": {
    locationType: "facility",
    title: "Semi Solid & Liquid Filling Room",
    description: descriptions["semi-solid-liquid-filling-room"].description,
    map: { x: 77.6, y: 52.8 },
    buildingMap: { x: 54.2, y: 13.0 },
  },

  "B2-F4-STOCK-TRCR": {
    locationType: "facility",
    title: "Tabletting Room / Capsulling Room",
    description: descriptions["tabletting-capsulling-room"].description,
    map: { x: 73.9, y: 52.8 },
    buildingMap: { x: 44.4, y: 13.0 },
  },

  "B2-F4-AAIR": {
    locationType: "facility",
    title: "Analytical & Instrumentation Room",
    description: descriptions["analytical-instrumentation-room"].description,
    map: { x: 68.1, y: 52.8 },
    buildingMap: { x: 28.9, y: 13.0 },
  },

  "B2-F4-COMMUNITY-PHARMACY": {
    locationType: "facility",
    title: "Community Pharmacy",
    description: descriptions["community-pharmacy"].description,
    map: { x: 62.5, y: 52.8 },
    buildingMap: { x: 14.0, y: 13.0 },
  },
};

export default sr2Floor4;
