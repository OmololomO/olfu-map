import sr1Floor1 from "./sr1-floor1";
import sr1Floor2 from "./sr1-floor2";
import sr1Floor3 from "./sr1-floor3";
import sr1Floor4 from "./sr1-floor4";
import sr1Floor5 from "./sr1-floor5";

function assignFloor(locations, floor) {
  return Object.fromEntries(
    Object.entries(locations).map(([id, location]) => [
      id,
      {
        ...location,
        floor,
      },
    ])
  );
}

const locations = {
  ...assignFloor(sr1Floor1, 1),
  ...assignFloor(sr1Floor2, 2),
  ...assignFloor(sr1Floor3, 3),
  ...assignFloor(sr1Floor4, 4),
  ...assignFloor(sr1Floor5, 5),
};

export default locations;
