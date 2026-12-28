import { type Topic, range, ink, paper, yellow } from "./types";

const period = 24;
const pixelsPerMeter = 0.75;
const surface = 124;
const bottom = (depth: number) => surface + 24 + depth * 9;

function wave(t: number, depth: number) {
  const speed = Math.sqrt(9.81 * depth);
  const wavelength = speed * period;
  const spacing = wavelength * pixelsPerMeter;
  const crest = 34 + t * spacing;
  return { speed, wavelength, spacing, crest };
}

export const ocean: Topic = {
  id: "ocean",
  title: "Ocean waves in shallow water",
  category: "Nature",
  color: "#b8e6ed",
  summary:
    "As long waves enter shallower water, they slow down and bunch together. Raise the seabed and watch how far a crest travels between beats.",
  steps: [
    [
      "Follow a crest",
      "Gravity pulls raised water back down. The resulting pressure differences move water sideways, lifting the surface nearby. Follow the left marker as the high point travels to the right.",
      "Wave crest",
    ],
    [
      "Raise the seabed",
      "In a long wave, water moves all the way down to the bottom. A shallower layer carries less water sideways at the same flow speed. The disturbance travels more slowly. Try reducing the depth.",
      "Seabed",
    ],
    [
      "Compare the gaps",
      "The source sends out a crest every 24 seconds. In shallower water each crest travels less far in that time, so the distance between neighboring crests shrinks.",
      "Wavelength",
    ],
  ],
  stepTimes: [0.12, 0.5, 0.89],
  parameter: ["Water depth", 1, 9, 4, "m"],
  fact: "A tsunami can behave as a shallow-water wave even far out at sea. What matters is how small the depth is compared with the distance between crests.",
  detail:
    "For small waves much longer than the water depth, wave speed is approximately √(g × depth), with g = 9.81 m/s². Wavelength equals speed times period. Each setting shows a separate flat seabed with still water before the waves arrive. One loop represents 24 seconds. Vertical dimensions are exaggerated. The dots track crests, not water particles. This model omits currents, reflections, changes in wave height and breaking.",
  source:
    "https://geo.libretexts.org/Bookshelves/Oceanography/Introduction_to_Physical_Oceanography_(Stewart)/16%3A_Ocean_Waves/16.1%3A_Linear_Theory_of_Ocean_Surface_Waves",
  quiz: [
    "What happens to long waves in shallower water if the period stays the same?",
    "They slow down and crests get closer together",
    "They speed up and crests spread apart",
    "Only the period changes",
  ],
  labelPositions: [
    [95, 26],
    [296, 26],
    [224, 26],
  ],
  points(t, depth) {
    const { crest, spacing } = wave(t, depth);
    return [
      [crest, surface - 12],
      [290, bottom(depth)],
      [crest + spacing / 2, 78],
    ];
  },
  describeReading(t, depth) {
    const { speed, wavelength } = wave(t, depth);
    return `Depth ${depth} meters. Wave speed ${speed.toFixed(2)} meters per second. Wavelength ${wavelength.toFixed(1)} meters. Period 24 seconds.`;
  },
  draw(t, depth) {
    const { speed, wavelength, spacing, crest } = wave(t, depth);
    const seabed = bottom(depth);
    const profile = range(201).map((i) => {
      const x = 10 + 2 * i;
      const y = surface - 12 * Math.cos((2 * Math.PI * (x - crest)) / spacing);
      return `${x} ${y}`;
    });
    return (
      <>
        <rect
          x="10"
          y={seabed}
          width="400"
          height={245 - seabed}
          fill="#e6b77b"
        />
        <path
          d={`M${profile.join("L")}V${seabed}H10Z`}
          fill="#528fce"
          strokeWidth="2"
        />
        <path d={`M${crest} 110V72m0 6h${spacing}m0 -6v38`} strokeWidth="2" />
        {[crest, crest + spacing].map((x, index) => (
          <circle
            key={index}
            cx={x}
            cy={surface - 12}
            r="9"
            fill={yellow}
            strokeWidth="2"
          />
        ))}
        <rect
          x="47"
          y="241"
          width="326"
          height="34"
          rx="17"
          fill={paper}
          strokeWidth="2"
        />
        <text
          x="210"
          y="264"
          fontSize="16"
          textAnchor="middle"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          {speed.toFixed(2)} m/s · {wavelength.toFixed(1)} m between crests
        </text>
      </>
    );
  },
};
