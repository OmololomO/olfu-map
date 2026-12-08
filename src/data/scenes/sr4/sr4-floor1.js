import "../../pins.css";

const sr4Floor1 = {
  "B4-F1-FAC-01": {
    panorama: "/panoramas/SR4/Floor1/B4-F1-FAC-01.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 87.6, y: 26.3 },
    buildingMap: { x: 65.8, y: 61.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -8,
        yaw: -145.5,
        sceneId: "B4-F1-FAC-02",
        targetPitch: -1,
        targetYaw: -145,
      },
      {
        type: "scene",
        text: "Exit Library",
        cssClass: "hotspot-pin exit-enter-door",
        pitch: -3.5,
        yaw: 63.6,
        sceneId: "B4-F1-NAV-01",
        targetPitch: 1.5,
        targetYaw: -266,
      },
      {
        type: "scene",
        text: "Exit Library/SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -2,
        yaw: -94.5,
        sceneId: "B4-F1-FAC-02",
        targetPitch: -1,
        targetYaw: -145,
      },
    ],
  },

  "B4-F1-FAC-02": {
    panorama: "/panoramas/SR4/Floor1/B4-F1-FAC-02.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 92.8, y: 27.9 },
    buildingMap: { x: 74.9, y: 24.9 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -12,
        yaw: 31.7,
        sceneId: "B4-F1-FAC-01",
        targetPitch: 0,
        targetYaw: 0,
      },
      {
        type: "scene",
        text: "Exit Library",
        cssClass: "hotspot-pin exit-door",
        pitch: -2,
        yaw: 43,
        sceneId: "B4-F1-NAV-01",
        targetPitch: 1.5,
        targetYaw: -266,
      },
      {
        type: "scene",
        text: "Exit Library/SR4",
        cssClass: "hotspot-pin exit-door",
        pitch: -1,
        yaw: -49,
        sceneId: "B4-F1-FAC-01",
        targetPitch: 0,
        targetYaw: 0,
      },
    ],
  },

  "B4-F1-NAV-01": {
    panorama: "/panoramas/SR4/Floor1/B4-F1-NAV-01.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 86.7, y: 22.3 },
    buildingMap: { x: 44.9, y: 69.2 },
    hotSpots: [
      {
        type: "scene",
        text: "Enter Library",
        cssClass: "hotspot-pin enter-door",
        pitch: -2,
        yaw: -88.7,
        sceneId: "B4-F1-FAC-01",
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
        locationId: "classroom",
        cssClass: "hotspot-pin info",
        pitch: -3.5,
        yaw: 222.7,
      },
      {
        type: "info",
        locationId: "classroom",
        cssClass: "hotspot-pin info",
        pitch: -5.8,
        yaw: 151.3,
      },
      {
        type: "info",
        locationId: "classroom",
        cssClass: "hotspot-pin info",
        pitch: -3,
        yaw: 117.9,
      },
    ],
  },
 
};

export default sr4Floor1;
