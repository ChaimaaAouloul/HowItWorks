import { type Topic, paper, yellow, ink } from "./types";

const sourceX = 66;
const sourceY = 173;
const pixelsPerKm = 55;
const soundSpeed = 343;
const timeToListener = (distance: number) => (distance * 1000) / soundSpeed;
const listenerX = (distance: number) => sourceX + distance * pixelsPerKm;

// Spend the first third of the animation on the first 1% of the journey.
function waveProgress(t: number) {
  return t < 1 / 3 ? t * 0.03 : 0.01 + (t * 3 - 1) * 0.99;
}

export const thunder: Topic = {
  id: "thunder",
  title: "Why thunder follows lightning",
  category: "Nature",
  color: "#283552",
  summary:
    "Lightning and thunder start together. The flash reaches you almost instantly, but the sound wave takes time to travel through the air.",
  steps: [
    [
      "Heat the air",
      "Lightning rapidly heats a narrow channel of air. As that air expands, it pushes the surrounding air outward. The first part of the animation slows this moment down.",
      "Lightning",
    ],
    [
      "Follow the pressure wave",
      "The disturbance spreads through the air as sound. Watch the blue arc move toward the house. The people inside have already seen the flash.",
      "Sound wave",
    ],
    [
      "Hear the thunder",
      "The sound reaches the house when the wave crosses the window. Double the distance to double the delay between seeing lightning and hearing thunder.",
      "Listener",
    ],
  ],
  stepTimes: [0.12, 0.5, 0.68],
  parameter: ["Distance to flash", 1, 5, 3, "km"],
  fact: "Different parts of a long lightning channel can be different distances from you. Their sounds arrive at different times, producing a rumble. If you hear thunder outdoors, get inside a substantial building or an enclosed hard-topped vehicle immediately.",
  detail:
    "The diagram tracks one pulse from one point on the channel, ignoring echoes and wind. Sound travels at about 343 m/s in air at 20 °C. Dividing distance in meters by that speed gives the travel time. Light covers 5 km in about 17 microseconds, so this display treats the flash as instantaneous. The playback rate adapts to the distance. The clock shows modeled seconds since the flash and the house is enlarged for clarity.",
  source: "https://www.weather.gov/safety/lightning-science-thunder",
  quiz: [
    "Why does the sound arrive later?",
    "Sound travels more slowly than light",
    "Lightning waits for the rain to stop",
    "The cloud stores the sound until it moves",
  ],
  labelPositions: [
    [89, 26],
    [222, 26],
    [323, 26],
  ],
  points(t, distance) {
    const radius = pixelsPerKm * distance * waveProgress(t);
    return [
      [54, 118],
      [sourceX + radius * 0.96, sourceY - radius * 0.28],
      [listenerX(distance), sourceY],
    ];
  },
  describeReading(t, distance) {
    const delay = timeToListener(distance);
    return `At ${distance} kilometers the delay is ${delay.toFixed(1)} seconds. ${waveProgress(t) >= 1 ? "Thunder has arrived." : "Sound is still traveling."}`;
  },
  draw(t, distance) {
    const progress = waveProgress(t);
    const delay = timeToListener(distance);
    const x = listenerX(distance);
    const radius = distance * pixelsPerKm * progress;
    return (
      <>
        <svg
          x="0"
          y="45"
          width="420"
          height="155"
          viewBox="0 45 420 155"
          overflow="hidden"
        >
          <path
            d="M0 193L28 158L79 195L151 156L233 189L344 149L420 177V200H0Z"
            fill="#556889"
            stroke="none"
          />
          <path
            d="M8 87Q-4 65 26 63Q48 38 72 59Q107 45 114 70Q138 71 132 89Z"
            fill="#a2b6ce"
            strokeWidth="2"
          />
          <path
            d="M67 89L45 127L63 124L52 147L70 144L66 173L86 132L70 134L84 109L64 114L78 89Z"
            fill={yellow}
            stroke="none"
            opacity={Math.max(0.14, 1 - t * 2.5)}
          />
          <path d="M0 198H420" stroke={paper} strokeWidth="3" />
          <g transform={`translate(${x} ${sourceY})`} strokeWidth="2">
            <path d="M-19 -12H19V24H-19Z" fill={paper} />
            <path d="M-25 -12L0 -33L25 -12Z" fill="#ff8065" />
            <rect
              x="-6"
              y="-6"
              width="12"
              height="12"
              fill={progress >= 1 ? yellow : "#859dc6"}
            />
          </g>
          <circle
            cx={sourceX}
            cy={sourceY}
            r={radius}
            stroke="#74e3ff"
            strokeWidth="3"
            fill="none"
          />
          <circle cx={sourceX} cy={sourceY} r="4" fill={yellow} stroke={ink} />
        </svg>
        <g
          textAnchor="middle"
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          fill={paper}
        >
          <text x="210" y="225" fill={progress >= 1 ? yellow : paper}>
            {progress >= 1 ? "Thunder reaches the house" : "Sound traveling"}
          </text>
          <text x="210" y="254">
            {(delay * progress).toFixed(1)} s elapsed · {delay.toFixed(1)} s
            delay
          </text>
        </g>
      </>
    );
  },
};
