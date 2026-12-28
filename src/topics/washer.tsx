import {
  type Point,
  type Topic,
  blue,
  ink,
  paper,
  range,
  yellow,
} from "./types";

const center: Point = [194, 115];
const drum = 68;
const tub = 87;
const releaseTime = 0.4;
const releaseAngle = -0.62;
const tangentLength = Math.sqrt(tub ** 2 - drum ** 2);
const contactAngle = releaseAngle + Math.atan2(tangentLength, drum);
const clamp = (fraction: number) => Math.max(0, Math.min(1, fraction));
const rimAcceleration = (rpm: number) =>
  (0.25 * ((rpm * 2 * Math.PI) / 60) ** 2) / 9.81;

function rim(angle: number, radius: number): Point {
  return [
    center[0] + radius * Math.cos(angle),
    center[1] + radius * Math.sin(angle),
  ];
}

function drawState(t: number, rpm: number) {
  const angularSpeed = 7 * (rpm / 800);
  const angle = releaseAngle + (t - releaseTime) * angularSpeed;
  const release = rim(releaseAngle, drum);
  const travel = Math.max(0, (t - releaseTime) * drum * angularSpeed);
  const tangent: Point = [
    release[0] - travel * Math.sin(releaseAngle),
    release[1] + travel * Math.cos(releaseAngle),
  ];
  const contactTime = releaseTime + tangentLength / (drum * angularSpeed);
  const drainFraction = clamp((t - contactTime) / (0.81 - contactTime));
  const collected = rim(
    contactAngle + (Math.PI / 2 - contactAngle) * drainFraction,
    tub,
  );
  const bend = clamp((t - 0.83) * 40) * (Math.PI / 2);
  const drain: Point = [
    center[0] + 12 * (1 - Math.cos(bend)) + 126 * clamp((t - 0.855) * 8),
    202 + 10 * clamp((t - 0.81) * 50) + 12 * Math.sin(bend),
  ];
  const drop: Point =
    t < releaseTime
      ? rim(angle, drum - 5 * (1 - clamp((t - 0.35) * 20)))
      : t < contactTime
        ? tangent
        : t < 0.81
          ? collected
          : drain;
  return { angle, drop, release, contactTime };
}

export const washer: Topic = {
  id: "washer",
  title: "Washing machine spin cycle",
  category: "Machines",
  color: "#e8e7fc",
  summary:
    "How does spinning make laundry drier? Follow a drop through the holes in a washing machine drum and out to the drain.",
  steps: [
    [
      "The drum holds the clothes",
      "The perforated inner drum spins with the laundry. Its wall pushes the clothes inward so they keep moving in a circle.",
      "Spinning drum",
    ],
    [
      "Water slips through a hole",
      "Once a drop releases through a hole, the drum stops pushing it inward. The drop keeps moving in the direction it was traveling until it hits the outer tub.",
      "Water drop",
    ],
    [
      "The tub collects the water",
      "The outer tub stays still and catches water from the spinning drum. Collected water runs to the bottom, where a pump sends it to the drain.",
      "Drain path",
    ],
  ],
  stepTimes: [0.15, 0.46, 0.9],
  parameter: ["Spin speed", 400, 1200, 800, "rpm"],
  fact: "For the same drum, doubling the spin speed quadruples the inward acceleration needed to keep clothes moving in a circle.",
  detail:
    "At the rim of this 25 cm radius drum, centripetal acceleration is the radius times angular speed squared, a = r × (2π × rpm / 60)². The reading divides this acceleration by standard gravity (about 9.81 m/s²). The diagram slows the rotation and follows one representative drop. Its flight across the narrow gap is drawn as a tangent, ignoring gravity and air drag during that short flight. Drainage and drop release timing are schematic.",
  quiz: [
    "What makes the clothes keep going around with the drum?",
    "The drum wall pushes the clothes inward",
    "The pump pulls the clothes around",
    "The drain water pushes the clothes outward",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force",
  labelPositions: [
    [98, 23],
    [325, 38],
    [340, 174],
  ],
  points(t, rpm) {
    const { drop } = drawState(t, rpm);
    // Stop the callout just before the drop so its white pin cannot cover it.
    const direction = Math.atan2(38 - drop[1], 325 - drop[0]);
    return [
      [158, 58],
      [drop[0] + 12 * Math.cos(direction), drop[1] + 12 * Math.sin(direction)],
      [309, 223],
    ];
  },
  describeReading: (_, rpm) =>
    `At ${rpm} revolutions per minute, the rim acceleration is ${rimAcceleration(rpm).toFixed(1)} times standard gravity, directed toward the center.`,
  draw(t, rpm) {
    const { angle, drop, release, contactTime } = drawState(t, rpm);
    const [x, y] = center;
    return (
      <>
        <path
          d={`M${x} 199V212Q${x} 224 ${x + 13} 224H347`}
          stroke="#8997ad"
          strokeWidth="16"
        />
        <path
          d={`M${x} 199V212Q${x} 224 ${x + 13} 224H347`}
          stroke={paper}
          strokeWidth="8"
        />
        <circle cx={x} cy={y} r={tub} fill="#d8e4f7" strokeWidth="3" />
        <circle cx={x} cy={y} r={drum} fill={paper} stroke="none" />
        <circle
          cx={x}
          cy={y}
          r={drum}
          stroke="#737d91"
          strokeWidth="5"
          strokeDasharray={`${(2 * Math.PI * drum) / 18 - 6} 6`}
          transform={`rotate(${(angle * 180) / Math.PI + 2.5} ${x} ${y})`}
        />
        <g transform={`rotate(${(angle * 180) / Math.PI} ${x} ${y})`}>
          {range(3).map((index) => (
            <path
              key={index}
              d={`M${x + 38} ${y - 17} q8 -12 19 -3 q10 7 9 19 q-1 15 -15 18 q-8 -2 -14 -9z`}
              fill={index === 0 ? "#f5ad94" : "#dab7f4"}
              strokeWidth="1.5"
              transform={`rotate(${index * 120} ${x} ${y})`}
            />
          ))}
          {t < releaseTime && (
            <path
              d={`M${x + 43} ${y}h-23m7 -5l-7 5 7 5`}
              stroke={ink}
              strokeWidth="2"
            />
          )}
        </g>
        {t >= releaseTime && t < contactTime && (
          <path
            d={`M${release.join(" ")}L${rim(contactAngle, tub).join(" ")}`}
            stroke={blue}
            strokeDasharray="3 3"
            strokeWidth="1.5"
          />
        )}
        <circle cx={296} cy={224} r={10} fill={yellow} strokeWidth="1.5" />
        <path d="M292 224h8m-3-3l3 3-3 3" strokeWidth="1.5" />
        <circle
          data-drop
          cx={drop[0]}
          cy={drop[1]}
          r={4.5}
          fill={blue}
          strokeWidth="1"
        />
        <g
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="96" y="262">
            {rpm} rpm
          </text>
          <text x="286" y="262">
            {rimAcceleration(rpm).toFixed(1)} × gravity at rim
          </text>
        </g>
      </>
    );
  },
};
