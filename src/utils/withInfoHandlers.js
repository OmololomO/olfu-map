// Gives info hotspots a click handler, and fills in their text from locations.js.
//
// An info hotspot can point to a location by its id:
//   { type: "info", locationId: "admission-office", cssClass: "hotspot-pin info", pitch: 0, yaw: 126 }
// Its title and description then come from that location, so they are only written once.
// A text or description written on the hotspot itself still wins.
//
// onInfoClick receives { sceneId, title, description } when an info hotspot is clicked.
export default function withInfoHandlers(scenes, locations = {}, onInfoClick) {
  const result = {};

  for (const [sceneId, scene] of Object.entries(scenes)) {
    result[sceneId] = {
      ...scene,
      hotSpots: scene.hotSpots?.map((hotspot) => {
        if (hotspot.type !== "info") return hotspot;

        const location = hotspot.locationId ? locations[hotspot.locationId] : null;

        if (hotspot.locationId && !location && import.meta.env.DEV) {
          console.warn(
            `${sceneId}: info hotspot points to a missing location "${hotspot.locationId}"`
          );
        }

        const title = hotspot.text || location?.title;
        const description = hotspot.description || location?.description;

        return {
          ...hotspot,
          text: title, // Pannellum shows this as the hover tooltip
          clickHandlerFunc: () => onInfoClick({ sceneId, title, description }),
        };
      }),
    };
  }

  return result;
}