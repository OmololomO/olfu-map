// Gives info hotspots a click handler, fills in their text from locations.js,
// and automatically assigns their category cssClass.
//
// An info hotspot can point to a location by its id:
//   { type: "info", locationId: "admission-office", pitch: 0, yaw: 126 }
// Its title, description, and cssClass then come from that location.
// A text, description, or cssClass written on the hotspot itself still wins.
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

        // Check locationId for restroom-women or restroom-men first, otherwise use locationType
        const idLower = hotspot.locationId?.toLowerCase() || "";
        let typeClass = location?.locationType || "";

        if (idLower.includes("restroom-women")) {
          typeClass = "restroom-women";
        } else if (idLower.includes("restroom-men")) {
          typeClass = "restroom-men";
        }

        const cssClass =
          hotspot.cssClass ||
          (typeClass ? `hotspot-pin info ${typeClass}` : "hotspot-pin info");

        return {
          ...hotspot,
          text: title,
          cssClass,
          clickHandlerFunc: () => onInfoClick({ sceneId, title, description }),
        };
      }),
    };
  }

  return result;
}
