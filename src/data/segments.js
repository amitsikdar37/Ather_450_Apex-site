export const segments = [
  {
    id: "1st-segment",
    title: "Powertrain",
    path: "segment 1",
    frameCount: 240,
    stats: "6 kW peak · 26 Nm · BLDC hub motor"
  },
  {
    id: "2nd-segment",
    title: "Battery Pack",
    path: "segment 2",
    frameCount: 240,
    stats: "2.9 kWh · 146 km range · IP67"
  },
  {
    id: "3rd-segment",
    title: "Dashboard",
    path: "segment 3",
    frameCount: 240,
    stats: "7\" TFT · OTA updates · Warp mode"
  },
  {
    id: "4th-segment",
    title: "Suspension",
    path: "segment 4",
    frameCount: 240,
    stats: "110mm travel · USD forks · CBS braking"
  },
  {
    id: "last-segment",
    title: "Warp Mode Full Reveal",
    path: "last segment",
    frameCount: 240,
    stats: "0–40 km/h in 3.3s · 100 km/h top speed · Warp+"
  }
];

export const getTotalFrames = () => segments.reduce((sum, seg) => sum + seg.frameCount, 0);
