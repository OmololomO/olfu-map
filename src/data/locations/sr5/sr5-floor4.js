import descriptions from "../locationDescriptions";

const sr5Floor4 = {
  "B5-F4-AUDITORIUM": {
    locationType: "facility",
    title: "Auditorium",
    description: descriptions["auditorium"].description,
    map: { x: 79.4, y: 6.1 },
  },
  
  "B5-F4-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 61.3, y: 6.7 },
    buildingMap: { x: 4.9, y: 60.6 },
  },
};

export default sr5Floor4;
