/* Numbers come from each module's MODEL_CARD.md or evaluation file on GitHub. */
export const modelScores = [
  { slug: "vehicle-horn-detection", name: "Vehicle horn", signal: "Microphone", precision: 0.998, recall: 0.999, note: "Internal test split" },
  { slug: "crash-detection-fusion", name: "Crash, by motion", signal: "Motion sensor", precision: 0.9, recall: 1, note: "Small dataset, one crash segment" },
  { slug: "crash-detection-fusion", name: "Crash, by sound", signal: "Microphone", precision: 0.868, recall: 0.792, note: "Held-out test" },
  { slug: "lane-change-detection-imu", name: "Lane change", signal: "Motion sensor", precision: 0.507, recall: 0.981, note: "Internal validation" },
  { slug: "aggressive-driving-detection-imu", name: "Aggressive driving", signal: "Motion sensor", precision: 0.929, recall: 0.51, note: "Final validation" },
  { slug: "road-sign-detection", name: "Road signs", signal: "Front camera", precision: 0.783, recall: 0.481, note: "9,062 test images" }
];

/** Two decimals would round 0.998 up to a perfect score. */
export const formatScore = (value: number) => (value > 0.99 && value < 1 ? value.toFixed(3) : value.toFixed(2));
