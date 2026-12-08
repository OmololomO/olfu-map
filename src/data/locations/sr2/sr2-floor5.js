import descriptions from "../locationDescriptions";

const sr2Floor5 = {
  "B2-F5-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 93.9, y: 61.8 },
    buildingMap: { x: 97.6, y: 86.5 },
  },

  "B2-F5-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 91.9, y: 61.8 },
    buildingMap: { x: 92.5, y: 86.5 },
  },

  "B2-F5-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 93.5, y: 57.4 },
    buildingMap: { x: 96.7, y: 50.0 },
  },

  "B2-F5-ROOM-501": {
    locationType: "laboratory",
    title: "Room 501 (Medtech Technology Laboratory 1)",
    description: descriptions["medtech-technology-laboratory"].description,
    map: { x: 66.3, y: 52.8 },
    buildingMap: { x: 24.1, y: 13.0 },
  },

  "B2-F5-ROOM-502": {
    locationType: "laboratory",
    title: "Room 502 (Medtech Technology Laboratory 2)",
    description: descriptions["medtech-technology-laboratory"].description,
    map: { x: 77.6, y: 52.8 },
    buildingMap: { x: 54.2, y: 13.0 },
  },

  "B2-F5-ROOM-503": {
    locationType: "laboratory",
    title: "Room 503 (Medtech TechnologyLaboratory 3)",
    description: descriptions["medtech-technology-laboratory"].description,
    map: { x: 81.8, y: 59.2 },
    buildingMap: { x: 65.4, y: 65.0 },
  },

  "B2-F5-ROOM-MTIR": {
    locationType: "facility",
    title: "Medical Technology Instrumentation Room",
    description: descriptions["medical-technology-instrumentation-laboratory"].description,
    map: { x: 86.4, y: 59.2 },
    buildingMap: { x: 77.7, y: 65.0 },
  },

  // "B2-F5-ROOM-501": {
  //   locationType: "facility",
  //   title: "Room 501 (Medtech Laboratory 1)",
  //   description: descriptions["none"].description,
  //   map: { x: 88.9, y: 52.8 },
  //   buildingMap: { x: 84.3, y: 13.0 },
  // },
};

export default sr2Floor5;
