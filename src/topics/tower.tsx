import { type Topic, blue, ink, paper, range, red } from "./types";

const tapY = 207;
const tankX = 100;
const tapX = 311;
const scale = 3.5;

function reading(time: number, height: number) {
  const fraction = Math.min(1, 1.5 * time);
  const depth = height * fraction;
  const x = tankX + (tapX - tankX) * Math.max(0, 3 * time - 2);
  const y = tapY - scale * (height - depth);
  return { x, y, depth, pressure: 9.81 * depth };
}

export const tower: Topic = {
  id: "tower",
  title: "Water tower pressure",
  category: "Infrastructure",
  color: "#d2eaf6",
  summary:
    "Why put a town’s water tank high above the street? Move a pressure gauge from the water surface to a closed tap. Try doubling the tower height.",
  steps: [
    [
      "Start at the surface",
      "The tank is open to the air. At the water surface the pressure matches the air outside, so the gauge reads zero.",
      "Water surface",
    ],
    [
      "Measure deeper down",
      "The deeper the gauge goes, the more water presses down from above. Every extra meter adds about 9.8 kilopascals of pressure.",
      "Gauge probe",
    ],
    [
      "Compare at the tap",
      "The reading stays steady as the probe moves sideways. At the same height, pressure in connected, still water is the same. Raise the tank and watch the reading increase.",
      "Closed tap",
    ],
  ],
  stepTimes: [0, 0.5, 0.999],
  fact: "A water surface 30 meters above a closed tap produces about 294 kPa of gauge pressure, even if the pipe winds around the block.",
  detail:
    "Gauge pressure is the pressure above atmospheric pressure. For a vented tank it is ρgh, with water density ρ = 1,000 kg/m³, gravity g = 9.81 m/s² and h the vertical depth below the surface. We move an imaginary sensor through stationary water. When a tap opens, pipe friction and flow speed can change the pressure.",
  quiz: [
    "If the water surface rises from 10 to 20 meters above a closed tap, what happens to its gauge pressure?",
    "It doubles",
    "It stays the same",
    "It halves",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid",
  parameter: ["Surface above tap", 10, 40, 30, "m"],
  describeReading(t, height) {
    const { depth, pressure } = reading(t, height);
    return `At ${depth.toFixed(1)} meters deep the gauge reads ${pressure.toFixed(1)} kilopascals.`;
  },
  labelPositions: [
    [102, 24],
    [212, 24],
    [346, 24],
  ],
  points: (t, h) => {
    const { x, y } = reading(t, h);
    return [
      [tankX, tapY - scale * h],
      [x, y],
      [340, tapY],
    ];
  },
  draw(t, h) {
    const { x, y, depth, pressure } = reading(t, h);
    const surface = tapY - scale * h;
    const bottom = surface + 22;
    const pipe = `M100 ${bottom}V207H311`;
    return (
      <>
        <path
          d={`M60 ${bottom}L45 222 M140 ${bottom}L155 222 M60 ${bottom}L155 222 M140 ${bottom}L45 222`}
          stroke="#626578"
        />
        <path d={pipe} strokeWidth="21" />
        <path d={pipe} strokeWidth="15" stroke={blue} />
        <path
          d={`M46 ${surface - 10}V${bottom}H154V${surface - 10}`}
          strokeWidth="5"
        />
        <rect
          x="49"
          y={surface}
          width="102"
          height="19.5"
          fill={blue}
          stroke="none"
        />
        <path d={`M92.5 ${bottom - 4}h15v8h-15z`} fill={blue} stroke="none" />
        <path
          d={`M166 ${surface}H183V207H166`}
          strokeDasharray="4 5"
          strokeWidth="2"
        />
        <path d="M310 207H340V217 M324 205V181 M312 181H336" strokeWidth="8" />
        <g transform="translate(286 112)">
          <circle r="48" fill={paper} />
          {range(9).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 30 - 120})`}
              d="M0 -40V-33"
            />
          ))}
          <path
            d="M0 0V-30"
            stroke={red}
            strokeWidth="5"
            transform={`rotate(${pressure * 0.6 - 120})`}
          />
          <circle r="5" fill={ink} />
          <text
            y="28"
            stroke="none"
            fill={ink}
            textAnchor="middle"
            fontWeight="bold"
            fontSize="14"
          >
            kPa
          </text>
        </g>
        <path
          d={`M${x} ${y}L251 142`}
          strokeDasharray="4 5"
          strokeWidth="1.5"
        />
        <circle cx={x} cy={y} r="7" fill={red} />
        <g
          fontSize="17"
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontWeight="bold"
        >
          <text x="103" y="256">
            Depth · {depth.toFixed(1)} m
          </text>
          <text x="304" y="256">
            {pressure.toFixed(1)} kPa
          </text>
        </g>
      </>
    );
  },
};
