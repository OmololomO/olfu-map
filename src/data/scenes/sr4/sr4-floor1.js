import "../../pins.css";

const sr4Floor1 = {
      "S41": {
    
    title: "SR4 Library",
    description: "",
    panorama: "/panoramas/SR4/Floor1/B4-GF-LRC-NAV01.jpg",
    pitch: 0,
    yaw: 0,
    floor: 1,
    map: { x: 87.6, y: 26.3 },
    buildingMap: { x: 65.8, y: 61.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -8,
        yaw: -145.5,
        sceneId: "S42",
        targetPitch: -1,
        targetYaw: -145,
      },
      {
        type: "scene",
        text: "Exit Library",
        cssClass: "hotspot-pin exit-enter-door",
        pitch: -3.5,
        yaw: 63.6,
        sceneId: "S43",
        targetPitch: 1.5,
        targetYaw: -266,
      },
      {
        type: "scene",
        text: "Exit Library/SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -2,
        yaw: -94.5,
        sceneId: "S42",
        targetPitch: -1,
        targetYaw: -145,
      },
    ],
  },

  "S42": {
    
    title: "SR4 Library",
    description: "",
    panorama: "/panoramas/SR4/Floor1/B4-GF-LRC-NAV02.jpg",
    pitch: 0,
    yaw: 0,
    floor: 1,
    map: { x: 92.8, y: 27.9 },
    buildingMap: { x: 74.9, y: 24.9 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -12,
        yaw: 31.7,
        sceneId: "S41",
        targetPitch: 0,
        targetYaw: 0,
      },
      {
        type: "scene",
        text: "Exit Library",
        cssClass: "hotspot-pin exit-door",
        pitch: -2,
        yaw: 43,
        sceneId: "S43",
        targetPitch: 1.5,
        targetYaw: -266,
      },
      {
        type: "scene",
        text: "Exit Library/SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -1,
        yaw: -49,
        sceneId: "S41",
        targetPitch: 0,
        targetYaw: 0,
      },
    ],
  },

  "S43": {
    
    title: "S43",
    description: "",
    panorama: "/panoramas/SR4/Floor1/B4-GF-NAV01.jpg",
    pitch: 0,
    yaw: 0,
    floor: 1,
    map: { x: 86.7, y: 22.3 },
    buildingMap: { x: 44.9, y: 69.2 },
    hotSpots: [
      {
        type: "scene",
        text: "Enter Library",
        cssClass: "hotspot-pin enter-door",
        pitch: -2,
        yaw: -88.7,
        sceneId: "S41",
        targetPitch: -2,
        targetYaw: -86.5,
      },
      {
        type: "scene",
        text: "Exit SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -2.5,
        yaw: 36,
        sceneId: "AAAA",
        targetPitch: 0,
        targetYaw: 0,
      },
      {
        type: "scene",
        text: "Exit SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -5,
        yaw: -39,
        sceneId: "AAAA",
        targetPitch: 0,
        targetYaw: 0,
      },

      // Info Pins
      {
        type: "info",
        text: "Classroom 101",
        cssClass: "hotspot-pin info",
        pitch: -3.5,
        yaw: 222.7,
        description: "",
      },
      {
        type: "info",
        text: "Classroom 102",
        cssClass: "hotspot-pin info",
        pitch: -5.8,
        yaw: 151.3,
        description: "",
      },
      {
        type: "info",
        text: "Classroom 103",
        cssClass: "hotspot-pin info",
        pitch: -3,
        yaw: 117.9,
        description: "",
      },
    ],
  },
 
};

export default sr4Floor1;
