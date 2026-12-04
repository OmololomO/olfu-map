import "../../pins.css";

const sr2Floor5 = {
  "B2-F5-NAV-01": {
    
    title: "B2-F5-NAV-01",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-01.jpg",
    pitch: 0,
    yaw: 87,
    floor: 5,
    map: { x: 93.5, y: 54.9 },
    buildingMap: { x: 95.9, y: 30.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -18,
        yaw: 55.5,
        sceneId: "B2-F5-NAV-06",
        targetPitch: -2.5,
        targetYaw: -3.5,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -12,
        yaw: 87,
        sceneId: "B2-F5-NAV-02",
        targetPitch: -2.5,
        targetYaw: 355,
      },
      
      // Info Pins
      {
        type: "info",
        text: "Elevator",
        cssClass: "hotspot-pin elevator",
        pitch: -7,
        yaw: -3.8,
        description: "",
      },
    ],
  },
  
  "B2-F5-NAV-02": {
    
    title: "B2-F5-NAV-02",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-02.jpg",
    pitch: 0,
    yaw: 177,
    floor: 5,
    map: { x: 86.4, y: 54.9 },
    buildingMap: { x: 77.6, y: 30.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -12.5,
        yaw: 179.5,
        sceneId: "B2-F5-NAV-01",
        targetPitch: -4,
        targetYaw: 256,
      },
      {
        type: "scene",
        text: "Move To Corner",
        cssClass: "hotspot-pin corner-move flip-x",
        pitch: -5,
        yaw: 199,
        sceneId: "B2-F5-NAV-06",
        targetPitch: -2.5,
        targetYaw: -3.5,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -16.5,
        yaw: 354.4,
        sceneId: "B2-F5-NAV-03",
        targetPitch: -1.5,
        targetYaw: 356,
      },
    ],
  },

  "B2-F5-NAV-03": {
    
    title: "B2-F5-NAV-03",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-03.jpg",
    pitch: 0,
    yaw: 177,
    floor: 5,
    map: { x: 82, y: 55.0 },
    buildingMap: { x: 64.5, y: 30.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -14,
        yaw: 171,
        sceneId: "B2-F5-NAV-02",
        targetPitch: 0,
        targetYaw: 178,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -8.6,
        yaw: 356,
        sceneId: "B2-F5-NAV-04",
        targetPitch: -2,
        targetYaw: -2,
      },

      // Info Pins
      {
        type: "info",
        locationId: "B2-F5-ROOM-503",
        cssClass: "hotspot-pin info",
        pitch: -2.2,
        yaw: 196.3,
      },
      {
        type: "info",
        locationId: "B2-F5-ROOM-503",
        cssClass: "hotspot-pin info",
        pitch: -4.5,
        yaw: 322,
      },
      {
        type: "info",
        locationId: "B2-F5-ROOM-502",
        cssClass: "hotspot-pin info",
        pitch: -3.7,
        yaw: 128.3,
      },
    ],
  },

  "B2-F5-NAV-04": {
    
    title: "B2-F5-NAV-04",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-04.jpg",
    pitch: 0,
    yaw: 177,
    floor: 5,
    map: { x: 72, y: 55.0 },
    buildingMap: { x: 38.5, y: 30.8 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -10,
        yaw: 180,
        sceneId: "B2-F5-NAV-03",
        targetPitch: 0,
        targetYaw: 172,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -7.6,
        yaw: -2,
        sceneId: "B2-F5-NAV-05",
        targetPitch: 0,
        targetYaw: 178,
      },

      // Info Pins
      {
        type: "info",
        locationId: "B2-F5-ROOM-501",
        cssClass: "hotspot-pin info",
        pitch: -5.4,
        yaw: 47.3,
      },
      {
        type: "info",
        locationId: "B2-F5-ROOM-502",
        cssClass: "hotspot-pin info",
        pitch: -5.5,
        yaw: 123.3,
      },
    ],
  },

  "B2-F5-NAV-05": {
    
    title: "B2-F5-NAV-05",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-05.jpg",
    pitch: -0.5,
    yaw: 0,
    floor: 5,
    map: { x: 59.3, y: 55.0 },
    buildingMap: { x: 3.8, y: 30.8 }, 
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -5.7,
        yaw: -2,
        sceneId: "B2-F5-NAV-04",
        targetPitch: -3.5,
        targetYaw: 180,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin stairs-down",
        pitch: -25,
        yaw: -87,
        sceneId: "B2-F4-NAV-07",
        targetPitch: 0,
        targetYaw: 178,
      },

      // Info Pins
      {
        type: "info",
        locationId: "B2-F5-ROOM-501",
        cssClass: "hotspot-pin info",
        pitch: -1.8,
        yaw: 329.3,
      },
    ],
  },

  "B2-F5-NAV-06": {
    
    title: "B2-F5-NAV-06",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-06.jpg",
    pitch: 0,
    yaw: 177,
    floor: 5,
    map: { x: 89.9, y: 56.0 },
    buildingMap: { x: 86.5, y: 39.4 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -14.5,
        yaw: -4,
        sceneId: "B2-F5-NAV-07",
        targetPitch: -3.5,
        targetYaw: 180,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -19,
        yaw: 245.7,
        sceneId: "B2-F5-NAV-01",
        targetPitch: -3,
        targetYaw: 87,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin corner-move",
        pitch: -2,
        yaw: 131,
        sceneId: "B2-F5-NAV-02",
        targetPitch: -2.5,
        targetYaw: -5,
      },

      // Info Pins
      {
        type: "info",
        locationId: "B2-F5-ROOM-MTIR",
        cssClass: "hotspot-pin info",
        pitch: -4.5,
        yaw: 15.8,
      },
    ],
  },

  "B2-F5-NAV-07": {
    
    title: "B2-F5-NAV-07",
    description: "",
    panorama: "/panoramas/SR2/Floor5/B2-F5-NAV-07.jpg",
    pitch: 0,
    yaw: 0,
    floor: 5,
    map: { x: 89.9, y: 59.7 },
    buildingMap: { x: 86.5, y: 71.4 },
    hotSpots: [
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin move",
        pitch: -12,
        yaw: -1,
        sceneId: "B2-F5-NAV-06",
        targetPitch: -1,
        targetYaw: 177,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin corner-move flip-x",
        pitch: -1.2,
        yaw: 4.5,
        sceneId: "B2-F5-NAV-01",
        targetPitch: -3,
        targetYaw: 87,
      },
      {
        type: "scene",
        text: "Move",
        cssClass: "hotspot-pin corner-move",
        pitch: -1.5,
        yaw: -9,
        sceneId: "B2-F5-NAV-02",
        targetPitch: -2.3,
        targetYaw: 355,
      },
      {
        type: "scene",
        text: "Move To Floor 4",
        cssClass: "hotspot-pin stairs-down",
        pitch: -27,
        yaw: 79,
        sceneId: "B2-F4-NAV-09",
        targetPitch: 0,
        targetYaw: 0,
      },

      // Info Pins
      {
        type: "info",
        locationId: "B2-F5-RESTROOM-MEN",
        cssClass: "hotspot-pin men-restroom",
        pitch: -1.8,
        yaw: 105.8,
      },
      {
        type: "info",
        locationId: "B2-F5-RESTROOM-WOMEN",
        cssClass: "hotspot-pin women-restroom",
        pitch: -2.2,
        yaw: 112.6,
      },
      {
        type: "info",
        locationId: "B2-F5-ROOM-MTIR",
        cssClass: "hotspot-pin info",
        pitch: -2,
        yaw: 202.4,
      },
      {
        type: "info",
        locationId: "B2-F5-ROOM-MTIR",
        cssClass: "hotspot-pin info",
        pitch: -1.7,
        yaw: 340.5,
      },
    ],
  },

};

export default sr2Floor5;
