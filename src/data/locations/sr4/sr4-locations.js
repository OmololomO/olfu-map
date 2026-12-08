import sr4Floor1 from "./sr4-floor1";
import sr4Floor2 from "./sr4-floor2";
import sr4Floor3 from "./sr4-floor3";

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
  ...assignFloor(sr4Floor1, 1),
  ...assignFloor(sr4Floor2, 2),
  ...assignFloor(sr4Floor3, 3),
};

export default locations;
