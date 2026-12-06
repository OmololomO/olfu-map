import "../pins.css";


const scenes = {
  "CN-01": {
    panorama: "/panoramas/Canteen/CN-01.jpg",
    pitch: 0,
    yaw: 0,
    floor: 1,
    map: { x: 88.6, y: 84.65 },
    hotSpots: [
      {
        type: "scene",
        text: "Exit Canteen",
        cssClass: "hotspot-pin exit-door flip-x",
        pitch: 0,
        yaw: -18.5,
        sceneId: "RD-04",
        targetPitch: 0,
        targetYaw: 0,
      },
      {
        type: "scene",
        text: "Exit Canteen",
        cssClass: "hotspot-pin exit-door",
        pitch: -0.4,
        yaw: -184,
        sceneId: "RD-02",
        targetPitch: 0,
        targetYaw: 0,
      },
    ],
  },

};

export default scenes;
