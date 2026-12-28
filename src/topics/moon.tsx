import { type Point, type Topic, paper, yellow } from "./types";

const phases = [
  "New Moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full Moon",
  "Waning gibbous",
  "Third quarter",
  "Waning crescent",
];
const sky = "#232844";
const orbitCenter: Point = [105, 138];
const orbitRadius = 73;
const disk = 56;

function lunarState(t: number) {
  const angle = t * 2 * Math.PI;
  const cosine = Math.cos(angle);
  const position: Point = [
    orbitCenter[0] + orbitRadius * cosine,
    orbitCenter[1] - orbitRadius * Math.sin(angle),
  ];
  // A half-ellipse bounds the sunlit region projected onto the visible disk.
  // At quadrature the ellipse collapses to a straight diameter.
  const width = Math.abs(cosine) * disk;
  const terminator =
    width < 0.001
      ? `L0 ${-disk}`
      : `A${width} ${disk} 0 0 ${cosine < 0 ? 1 : 0} 0 ${-disk}`;
  const quadrant = t * 4;
  const fraction = Math.round(50 * (1 - cosine));
  const phase =
    fraction % 50 === 0
      ? 2 * Math.round(quadrant)
      : Math.floor(quadrant) * 2 + 1;
  return { position, terminator, fraction, name: phases[phase % 8] };
}

export const moon: Topic = {
  id: "moon",
  title: "Phases of the Moon",
  category: "Space",
  color: "#c8c1fa",
  summary:
    "The Moon reflects sunlight. As it travels around Earth, we see a changing share of its bright half. Match the view from above to the Moon in our sky.",
  steps: [
    [
      "Start at new Moon",
      "The Moon lies on the Sun’s side of Earth. Its lit half faces away from us. As the Moon moves on, a growing crescent appears.",
      "New Moon side",
    ],
    [
      "Reach first quarter",
      "One quarter of the way through the cycle, we see half the disk lit. The bright area keeps growing, or waxing.",
      "First quarter",
    ],
    [
      "See the full Moon",
      "The Moon is now opposite the Sun in our sky. We see the entire bright side. After this, the lit area shrinks, or wanes.",
      "Full Moon side",
    ],
    [
      "Return through third quarter",
      "The opposite half of the disk is lit at third quarter. A thinning crescent leads back to new Moon. Rotate the sky view to see how orientation changes the appearance.",
      "Third quarter",
    ],
  ],
  stepTimes: [0, 0.25, 0.5, 0.75],
  parameter: ["Sky view rotation", 0, 180, 0, "°"],
  fact: "A cycle from one new Moon to the next takes about 29.5 days. A full Moon rises around sunset.",
  detail:
    "The left panel looks down from the north, keeping sunlight from the right. The right panel shows the disk from Earth with north up at zero rotation. For a circular orbit and parallel sunlight, the lit fraction is (1 − cos θ) / 2, where θ measures angular progress since new Moon. The diagram exaggerates sizes and omits orbital tilt, eclipses and earthshine. The orbit’s tilt usually keeps the Moon clear of Earth’s shadow at full Moon.",
  quiz: [
    "Why does the Moon look like a crescent?",
    "We see only a sliver of its sunlit half",
    "Earth’s shadow usually covers it",
    "Its surface makes less light",
  ],
  source: "https://science.nasa.gov/moon/moon-phases/",
  labelPositions: [
    [172, 24],
    [105, 24],
    [73, 24],
    [104, 253],
  ],
  points: () => [
    [196, 134],
    [105, 47],
    [15, 139],
    [105, 228],
  ],
  describeReading(t, rotation) {
    const { name, fraction } = lunarState(t);
    return `${name}. About ${fraction} percent of the visible disk is lit. Sky view rotated ${rotation} degrees.`;
  },
  draw(t, rotation) {
    const { position, fraction, terminator, name } = lunarState(t);
    return (
      <g stroke="none">
        <rect width="420" height="280" fill={sky} />
        <path d="M226 28V252" stroke="#505573" strokeWidth="1" />
        {[110, 138, 166].map((y) => (
          <path
            key={y}
            d={`M217 ${y}h-19l5 -4m-5 4 5 4`}
            stroke={yellow}
            strokeWidth="2"
          />
        ))}
        <circle
          cx={orbitCenter[0]}
          cy={orbitCenter[1]}
          r={orbitRadius}
          stroke="#9aabcc"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle cx="105" cy="138" r="23" fill="#305395" />
        <path d="M105 115a23 23 0 0 1 0 46Z" fill="#60beee" />
        <path d="M107 118l13 9 -8 10 4 10 -7 8 -4 -19Z" fill="#93d79d" />
        <g transform={`translate(${position.join(" ")})`} data-moon>
          <circle r="12" fill="#4a526f" stroke={paper} strokeWidth="1.5" />
          <path d="M0 -12a12 12 0 0 1 0 24Z" fill={paper} />
        </g>
        <g
          transform={`translate(322 138) rotate(${rotation}) scale(${t < 0.5 ? 1 : -1} 1)`}
          data-sky
        >
          <circle r={disk} fill="#3b405d" stroke="#727798" strokeWidth="1" />
          <path
            d={`M0 ${-disk} A${disk} ${disk} 0 0 1 0 ${disk} ${terminator}Z`}
            fill={paper}
          />
        </g>
        <g fill={paper} fontSize="15" textAnchor="middle" fontWeight="bold">
          <text x="105" y="181">
            Earth
          </text>
          <text x="322" y="58">
            From Earth
          </text>
          <text x="322" y="223">
            {name}
          </text>
          <text x="322" y="248" fill={yellow}>
            {fraction}% lit
          </text>
        </g>
      </g>
    );
  },
};
