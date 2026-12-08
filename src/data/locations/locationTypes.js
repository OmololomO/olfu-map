// The location types shown in the filter, in the order they appear.
//
// value: must match the `locationType` written in locations.js exactly (lowercase, no spaces)
// label: the text shown on the button
//
// To add a type, add one line here, and a marker color in MapPins.css:
//   .library-marker { --marker-color: #8e44ad; }
export const LOCATION_TYPES = [
  { value: "faculty", label: "Faculty" },
  { value: "facility", label: "Facilities" },
  { value: "restroom", label: "Restrooms" },
  { value: "elevator", label: "Elevators" },
  { value: "classroom", label: "Classrooms" },
  { value: "laboratory", label: "Laboratories" },
  { value: "food", label: "Food" },
];
