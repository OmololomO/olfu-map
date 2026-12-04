import sr1Locations from "./locations/sr1/sr1-locations";
import sr2Locations from "./locations/sr2/sr2-locations";
import sr3Locations from "./locations/sr3/sr3-locations";
import sr4Locations from "./locations/sr4/sr4-locations";
import sr5Locations from "./locations/sr5/sr5-locations";
import outsideLocations from "./locations/outside-locations";

// Assign building identities to each scene
function assignBuilding(Locations, building) {
  return Object.fromEntries(
    Object.entries(Locations).map(([id, scene]) => [
      id,
      {
        ...scene,
        building,
      },
    ])
  );
}

// Combine all scene registries
const locations = {
  ...assignBuilding(sr1Locations, "SR1"),
  ...assignBuilding(sr2Locations, "SR2"),
  ...assignBuilding(sr3Locations, "SR3"),
  ...assignBuilding(sr4Locations, "SR4"),
  ...assignBuilding(sr5Locations, "SR5"),
  ...assignBuilding(outsideLocations, "Outside"),
};

export default locations;
