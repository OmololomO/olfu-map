import sr5Floor1 from "./sr5-floor1";
import sr5Floor2 from "./sr5-floor2";
import sr5Floor3 from "./sr5-floor3";
import sr5Floor4 from "./sr5-floor4";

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
  ...assignFloor(sr5Floor1, 1),
  ...assignFloor(sr5Floor2, 2),
  ...assignFloor(sr5Floor3, 3),
  ...assignFloor(sr5Floor4, 4),
};

export default locations;
