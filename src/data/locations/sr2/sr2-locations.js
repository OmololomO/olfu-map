import sr2Floor1 from "./sr2-floor1";
import sr2Floor2 from "./sr2-floor2";
import sr2Floor3 from "./sr2-floor3";
import sr2Floor4 from "./sr2-floor4";
import sr2Floor5 from "./sr2-floor5";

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
  ...assignFloor(sr2Floor1, 1),
  ...assignFloor(sr2Floor2, 2),
  ...assignFloor(sr2Floor3, 3),
  ...assignFloor(sr2Floor4, 4),
  ...assignFloor(sr2Floor5, 5),
};

export default locations;
