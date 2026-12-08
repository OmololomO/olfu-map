import "../../pins.css";

const sr1Floor5 = {
  "B1-F5-NAV-01": {
    panorama: "panoramas/SR1/Floor5/B1-F5-NAV-01.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 58.8, y: 81.8 },
    buildingMap: { x: 19.9, y: 36.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move To Floor 4",
        cssClass: "hotspot-pin stairs-down flip-x",
        pitch: -20.9,
        yaw: 27.2,
        sceneId: "B1-F4-NAV-01",
        targetPitch: 3,
        targetYaw: 89,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin corner-move flip-x",
        pitch: -1.5,
        yaw: 214,
        sceneId: "B1-F5-NAV-02",
        targetPitch: 3,
        targetYaw: 175,
      },
    ],
  },

  "B1-F5-NAV-02": {
    panorama: "panoramas/SR1/Floor5/B1-F5-NAV-02.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 64.7, y: 79.9 },
    buildingMap: { x: 43.5, y: 25.4 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -0.1,
        yaw: 166.4,
        sceneId: "B1-F5-NAV-03",
        targetPitch: 3,
        targetYaw: 180,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin corner-move",
        pitch: 5.6,
        yaw: -14.6,
        sceneId: "B1-F5-NAV-01",
        targetPitch: -1.5,
        targetYaw: 0.4,
      },
    ],
  },

  "B1-F5-NAV-03": {
    panorama: "panoramas/SR1/Floor5/B1-F5-NAV-03.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 72.2, y: 79.9 },
    buildingMap: { x: 73.5, y: 25.4 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -9.2,
        yaw: 0.5,
        sceneId: "B1-F5-NAV-02",
        targetPitch: 0.8,
        targetYaw: 1.7,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -11.4,
        yaw: 180.5,
        sceneId: "B1-F5-NAV-04",
        targetPitch: 3,
        targetYaw: 180,
      },
    ],
  },

  "B1-F5-NAV-04": {
    panorama: "panoramas/SR1/Floor5/B1-F5-NAV-04.jpg",
    pitch: 0,
    yaw: 0,
    map: { x: 76.8, y: 79.9 },
    buildingMap: { x: 91.9, y: 25.4 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -3.1,
        yaw: 0,
        sceneId: "B1-F5-NAV-03",
        targetPitch: 1.4,
        targetYaw: -1.3,
      },
      {
        type: "scene",
        text: "Move To Floor 4",
        cssClass: "hotspot-pin stairs-down flip-x",
        pitch: -16.5,
        yaw: 87.6,
        sceneId: "B1-F4-NAV-04",
        targetPitch: 0,
        targetYaw: 0,
      },
    ],
  },
};

export default sr1Floor5;
