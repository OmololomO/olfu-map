import sr4Floor1 from "./sr4-floor1";
import sr4Floor2 from "./sr4-floor2";
import sr4Floor3 from "./sr4-floor3";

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
  ...assignFloor(sr4Floor1, 1),
  ...assignFloor(sr4Floor2, 2),
  ...assignFloor(sr4Floor3, 3),
};

export default scenes;
