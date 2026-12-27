import { type Topic, blue, ink, paper, yellow } from "./types";

const radius = 43;
const cylinderHeight = 100;
const surface = 137;

function displaced(time: number, max: number) {
  return max * Math.sin((Math.PI * time) / 2) ** 2;
}

export const buoyancy: Topic = {
  id: "buoyancy",
  title: "Buoyancy",
  category: "Physics",
  color: "#a2ecdc",
  summary:
    "Water pushes upward on a submerged object. Lower a cylinder into a tank and compare that push with the weight of the water it displaces.",
  steps: [
    [
      "Lower the cylinder",
      "A support holds the cylinder and slowly lowers it. More water has to move out of the way as the bottom goes deeper.",
      "Solid cylinder",
    ],
    [
      "Compare water pressures",
      "Water pressure increases with depth. The pressure on the bottom pushes up more than the pressure at the top pushes down.",
      "Bottom face",
    ],
    [
      "Read the buoyant force",
      "Check the displaced volume and force near the bottom of the stroke. At one liter, displaced fresh water weighs about 9.8 newtons.",
      "Buoyant force",
    ],
  ],
  fact: "A ship can float even though its hull is made of steel. Its shape encloses air and lets it displace enough water before water reaches the deck.",
  detail:
    "Archimedes’ principle gives F = ρgV. The cylinder has a volume of 2 L. Fresh water has a density of approximately 1 kg/L and the model uses g = 9.81 m/s². The waterline is held at a fixed height by an overflow outlet. Playback resets after each dip.",
  quiz: [
    "What happens to the buoyant force if twice as much of the cylinder is under water?",
    "It doubles",
    "It halves",
    "It stays the same",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
  parameter: ["Maximum displaced volume", 0, 20, 14, "dL"],
  stepTimes: [0.25, 0.6, 0.97],
  points(t, p) {
    const bottom = surface + (cylinderHeight * displaced(t, p)) / 20;
    return [
      [126, bottom - 64],
      [126, bottom],
      [201, bottom - 29],
    ];
  },
  draw(t, p) {
    const volume = displaced(t, p) / 10;
    const force = 9.81 * volume;
    const bottom = surface + (cylinderHeight * volume) / 2;
    const top = bottom - cylinderHeight;
    const arrowHeight = 10 + force * 2.4;
    return (
      <>
        <path d="M27 137H237V251H27Z" fill={blue} />
        <path
          d="M27 105V251H237V149M237 136V105M237 136H252V154M237 149H243V154"
          strokeWidth="4"
        />
        <path d={`M126 17V${top}`} strokeWidth="4" />
        <rect
          x={126 - radius}
          y={top}
          width={radius * 2}
          height={cylinderHeight}
          fill={yellow}
        />
        <path
          d={`M${126 - radius} ${surface}H${126 + radius}V${bottom}H${126 - radius}Z`}
          fill={blue}
          stroke="none"
          opacity=".54"
        />
        <path
          d="M28 137H237"
          stroke={paper}
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        {force > 0.065 && (
          <path
            d={`M201 ${bottom}v${-arrowHeight}m-6 8l6-8l6 8`}
            stroke={paper}
            strokeWidth="4"
          />
        )}
        <g fill={ink} stroke="none" textAnchor="middle">
          <text x="322" y="99" fontSize="13">
            Water displaced
          </text>
          <text x="322" y="126" fontSize="23" fontWeight="bold">
            {volume.toFixed(2)} L
          </text>
          <text x="322" y="170" fontSize="13">
            Upward force
          </text>
          <text x="322" y="197" fontSize="23" fontWeight="bold">
            {force.toFixed(2)} N
          </text>
        </g>
      </>
    );
  },
};
