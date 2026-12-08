import sr3Floor1 from "./sr3-floor1";
import sr3Floor2 from "./sr3-floor2";
import sr3Floor3 from "./sr3-floor3";
import sr3Floor4 from "./sr3-floor4";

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
  ...assignFloor(sr3Floor1, 1),
  ...assignFloor(sr3Floor2, 2),
  ...assignFloor(sr3Floor3, 3),
  ...assignFloor(sr3Floor4, 4),
};

export default locations;
