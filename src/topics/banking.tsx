import { type Point, type Topic, blue, ink, paper, range } from "./types";

const airspeed = 70;
const gravity = 9.81;
const flightTime = 6;
const scale = 0.25;
const start: Point = [270, 215];

function turn(bank: number) {
  const radians = (bank * Math.PI) / 180;
  const inward = gravity * Math.tan(radians);
  return {
    radians,
    inward,
    radius: bank === 0 ? Infinity : airspeed ** 2 / inward,
  };
}

function groundPoint(t: number, radius: number): Point {
  const traveled = airspeed * flightTime * t;
  if (!Number.isFinite(radius)) return [start[0], start[1] - scale * traveled];
  const angle = traveled / radius;
  return [
    start[0] + scale * 2 * radius * Math.sin(angle / 2) ** 2,
    start[1] - scale * radius * Math.sin(angle),
  ];
}

function Force({
  x,
  y,
  length,
  angle,
  color,
}: {
  x: number;
  y: number;
  length: number;
  angle: number;
  color: string;
}) {
  return (
    <path
      d={`M0 0h${length}m-7 -6l7 6 -7 6`}
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={color}
      strokeWidth="3.5"
    />
  );
}

export const banking: Topic = {
  id: "banking",
  title: "How airplanes turn",
  category: "Transportation",
  color: "#d6eaf6",
  summary:
    "An airplane leans into a turn. Tilting its lift sideways bends the flight path. Compare gentle and steep banks at the same speed.",
  steps: [
    [
      "Tilt the wings",
      "The pilot banks the airplane. The lift arrow tilts with the wings. Its sideways part points toward the inside of the turn.",
      "Tilted lift",
    ],
    [
      "Hold the altitude",
      "In a level turn, only the vertical part of lift balances weight. The total lift must increase as the bank gets steeper.",
      "Lift components",
    ],
    [
      "Follow the turn",
      "The sideways part of lift curves the path. Try a steeper bank at the same speed to tighten the turn.",
      "Flight path",
    ],
  ],
  stepTimes: [0.15, 0.5, 0.87],
  parameter: ["Bank angle", 0, 60, 30, "°"],
  fact: "A 60° bank needs twice the lift of straight, level flight to hold the same altitude.",
  detail:
    "This ideal coordinated turn assumes no wind, constant 70 m/s airspeed and fixed altitude. The vertical component of lift balances weight, and the horizontal component produces an inward acceleration of g × tan(bank angle). The turn radius is airspeed squared divided by this acceleration. The right panel traces six seconds of motion at a constant scale. Aircraft size and force arrows are enlarged. The model omits banking in and out, thrust and drag.",
  quiz: [
    "At the same speed, what does a steeper bank do in a level turn?",
    "It decreases the turn radius",
    "It makes the airplane fly straight",
    "It increases the turn radius",
  ],
  source:
    "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/banking-turns/",
  points(t, bank) {
    const { inward, radius } = turn(bank);
    const [x, y] = groundPoint(t, radius);
    return [
      [99 + (48 * inward) / gravity, 94],
      [99, 117],
      [x + 10, y + 12],
    ];
  },
  labelPositions: [
    [87, 24],
    [87, 24],
    [322, 24],
  ],
  describeReading(_, bank) {
    const { inward, radius } = turn(bank);
    return `${bank} degree bank. ${inward.toFixed(1)} meters per second squared inward acceleration. ${bank === 0 ? "Straight path." : `Turn radius ${Math.round(radius)} meters.`}`;
  },
  draw(t, bank) {
    const { radians, inward, radius } = turn(bank);
    const sideLength = (48 * inward) / gravity;
    const lifted = 48 / Math.cos(radians);
    const [flightX, flightY] = groundPoint(t, radius);
    const heading =
      bank === 0 ? 0 : (((airspeed * flightTime * t) / radius) * 180) / Math.PI;
    return (
      <>
        <path d="M215 52V233" stroke="#97aebb" strokeWidth="1.5" />
        <g transform={`rotate(${bank} 99 142)`} fill={paper} strokeWidth="2">
          <path d="M31 142l51 1 8-7h18l8 7 50-1-6 7h-42c-4 6-10 10-19 10s-15-4-19-10H37z" />
          <path d="M91 142l6-19h6l4 19z" fill="#9cb3c5" />
          <circle cx="68" cy="152" r="6" fill="#9cb3c5" />
          <circle cx="130" cy="152" r="6" fill="#9cb3c5" />
        </g>
        <Force x={99} y={142} length={lifted} angle={bank - 90} color={blue} />
        <Force x={99} y={157} length={48} angle={90} color="#ac3a2f" />
        {sideLength > 8 && (
          <>
            <path
              d={`M99 142V94H${99 + sideLength}V142`}
              stroke="#657287"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <Force
              x={99}
              y={142}
              length={sideLength}
              angle={0}
              color="#2b7548"
            />
          </>
        )}
        <polyline
          points={range(33)
            .map((i) => groundPoint(i / 32, radius).join(","))
            .join(" ")}
          fill="none"
          stroke="#849aac"
          strokeDasharray="4 6"
        />
        <polyline
          points={range(33)
            .map((i) => groundPoint((t * i) / 32, radius).join(","))
            .join(" ")}
          fill="none"
          stroke={blue}
          strokeWidth="3.5"
        />
        <path
          d="M0 -12q4 1 4 10l12 10h-5L4 5l-1 6H-3l-1-6-7 3h-5l12-10q0-9 4-10z"
          transform={`translate(${flightX} ${flightY}) rotate(${heading})`}
          fill={paper}
          strokeWidth="1.5"
        />
        <g
          fill={ink}
          fontSize="14"
          fontWeight="bold"
          textAnchor="middle"
          stroke="none"
        >
          <text x="99" y="237">
            From behind
          </text>
          <text x="322" y="237">
            From above
          </text>
          <text x="104" y="259">
            {inward.toFixed(1)} m/s² inward
          </text>
          <text x="314" y="259">
            {bank === 0
              ? "Straight path"
              : `${Math.round(radius)} m turn radius`}
          </text>
        </g>
      </>
    );
  },
};
