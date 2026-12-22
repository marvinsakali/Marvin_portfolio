export const stages = [
  { name: "Capture", caption: "Collect visible and infrared imagery from Landsat.", x: 17, y: 78 },
  { name: "Clean", caption: "Mask clouds and shadows to exclude unreliable pixels.", x: 49, y: 7 },
  { name: "Analyze", caption: "Calculate the Normalized Burn Ratio (NBR) from infrared bands.", x: 46, y: 94 },
  { name: "Map", caption: "Map the burn scar, shown in tan against healthy vegetation.", x: 81, y: 78 },
];

export const duration = 16;
