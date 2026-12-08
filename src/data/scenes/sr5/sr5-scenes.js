import sr5Floor1 from "./sr5-floor1";
import sr5Floor2 from "./sr5-floor2";
import sr5Floor3 from "./sr5-floor3";
import sr5Floor4 from "./sr5-floor4";

function assignFloor(scenes, floor) {
  return Object.fromEntries(
    Object.entries(scenes).map(([id, scene]) => [
      id,
      {
        ...scene,
        floor,
      },
    ])
  );
}

const scenes = {
  ...assignFloor(sr5Floor1, 1),
  ...assignFloor(sr5Floor2, 2),
  ...assignFloor(sr5Floor3, 3),
  ...assignFloor(sr5Floor4, 4),
};

export default scenes;
