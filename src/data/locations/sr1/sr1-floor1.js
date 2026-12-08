import descriptions from "../locationDescriptions";

const sr1Floor1 = {
  "B1-F1-ADMISSION-OFFICE": {
    locationType: "facility",
    title: "Admissions Office",
    description: descriptions["admission-office"].description,
    map: { x: 56.3, y: 86.1 },
    buildingMap: { x: 9.9, y: 63.0 },
  },

  "B1-F1-ITO": {
    locationType: "facility",
    title: "ITO",
    description: descriptions["ito"].description,
    map: { x: 57.4, y: 83.9 },
    buildingMap: { x: 14.3, y: 49 },
  },

  "B1-F1-RESTROOM-WOMEN": {
    locationType: "restroom",
    title: "Women's Restroom",
    description: descriptions["restroom-women"].description,
    map: { x: 57.8, y: 78.6 },
    buildingMap: { x: 15.9, y: 17.0 },
  },

  "B1-F1-RESTROOM-MEN": {
    locationType: "restroom",
    title: "Men's Restroom",
    description: descriptions["restroom-men"].description,
    map: { x: 57.8, y: 76.9 },
    buildingMap: { x: 15.9, y: 7.6 },
  },

  "B1-F1-ELEVATOR": {
    locationType: "elevator",
    title: "Elevator",
    description: descriptions["elevator"].description,
    map: { x: 55.0, y: 81.2 },
    buildingMap: { x: 4.8, y: 33.2 },
  },

  "B1-F1-SFS": {
    locationType: "facility",
    title: "Student Financial Services",
    description: descriptions["student-financial-services"].description,
    map: { x: 74.2, y: 79.9 },
    buildingMap: { x: 81.5, y: 25.4 },
  },

  "B1-F1-REGISTRAR": {
    locationType: "facility",
    title: "Registrar",
    description: descriptions["registrar"].description,
    map: { x: 64.6, y: 82.1 },
    buildingMap: { x: 43.1, y: 38.7 },
  },

  "B1-F1-HRD": {
    locationType: "facility",
    title: "HRD",
    description: descriptions["hrd"].description,
    map: { x: 61.7, y: 77.7 },
    buildingMap: { x: 31.5, y: 12.0 },
  },

  "B1-F1-CAMPUS-ADMIN": {
    locationType: "facility",
    title: "Campus Admin",
    description: descriptions["campus-admin"].description,
    map: { x: 65.6, y: 77.7 },
    buildingMap: { x: 47.1, y: 12.0 },
  },
};

export default sr1Floor1;
