import { type Topic, range, paper, ink, yellow } from "./types";

const pivotX = 173;
const pivotY = 148;
const spacing = 51;
const leftForce = 200;
const leftDistance = 1;
const leftMoment = leftForce * leftDistance;
const rightForce = 100;

function beamState(t: number, distance: number) {
  const imbalance = rightForce * distance - leftMoment;
  const swing = Math.max(0, 3 * t - 2);
  // Illustrate only the direction of tipping, stopping at 12 degrees.
  const angle =
    (Math.sign(imbalance) * Math.min(1, 2 * swing ** 2) * Math.PI) / 15;
  const cosine = Math.cos(angle);
  function position(meters: number) {
    return {
      x: pivotX + meters * spacing * cosine,
      y: pivotY + meters * spacing * Math.sin(angle),
    };
  }
  return {
    position,
    left: Math.round(leftMoment * cosine),
    right: Math.round(rightForce * distance * cosine),
    outcome:
      imbalance > 0 ? "Right down" : imbalance < 0 ? "Left down" : "Balanced",
  };
}

function stations(t: number, distance: number) {
  const { position } = beamState(t, distance);
  return range(4).map((index) => ({
    ...position(index + 1),
    size: 48,
    value: index + 1,
    label: `Position at ${index + 1} m`,
  }));
}

export const lever: Topic = {
  id: "lever",
  title: "Balancing a lever",
  category: "Machines",
  color: "#fadba1",
  summary:
    "Can a smaller force balance a larger one? Tap a numbered point to move the 100 N force along the beam, then see which side tips down.",
  steps: [
    [
      "Push down on the left",
      "A downward force makes the beam want to turn around its pivot. That turning effect is called torque. The left force of 200 newtons acts one meter from the pivot.",
      "Left force",
    ],
    [
      "Choose a lever arm",
      "Torque equals force times the perpendicular distance from the pivot to the line of the force. On a level beam, moving a force twice as far out doubles its torque.",
      "Right force",
    ],
    [
      "Release the beam",
      "The greater torque wins. The beam stays level when the two torques cancel. Try moving the smaller force to the second position and compare the readings.",
      "Pivot",
    ],
  ],
  stepTimes: [0.21, 0.48, 0.94],
  parameter: ["Right force distance", 1, 4, 3, "m"],
  targets: stations,
  fact: "A longer wrench lets the same hand force produce more torque when you push at right angles to the handle.",
  detail:
    "The first two steps hold a weightless beam level. The arrows show constant downward forces. After release, the pivot supports the beam and the difference in torques determines the initial direction of rotation. For a tilt angle θ, each horizontal moment arm is its distance along the beam times cos θ. The readings show the opposing torque magnitudes, rounded to the nearest newton-meter. Tipping is illustrated up to 12°, with no prediction of angular speed.",
  source:
    "https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium",
  quiz: [
    "Where should the right-hand 100 N force act to balance 200 N one meter to the left?",
    "Two meters from the pivot",
    "One meter from the pivot",
    "Four meters from the pivot",
  ],
  labelPositions: [
    [218, 23],
    [124, 23],
    [184, 23],
  ],
  points(t, distance) {
    const { position } = beamState(t, distance);
    return [
      [position(-leftDistance).x, 101],
      [position(distance).x, 120],
      [pivotX, pivotY],
    ];
  },
  describeReading(t, distance) {
    const { left, right, outcome } = beamState(t, distance);
    return `Left torque ${left} newton-meters. Right torque ${right} newton-meters. ${t < 2 / 3 ? "Beam held level." : outcome + "."}`;
  },
  draw(t, distance) {
    const { position, left, right, outcome } = beamState(t, distance);
    const start = position(-2.7);
    const end = position(4.4);
    return (
      <>
        <path d="M173 148L139 219H207Z" fill={paper} />
        <path d="M95 219H251" strokeWidth="5" />
        <path d={`M${start.x} ${start.y}L${end.x} ${end.y}`} strokeWidth="18" />
        <circle cx={pivotX} cy={pivotY} r="9" fill={paper} />
        {stations(t, distance).map(({ x, y, value }) => (
          <g key={value}>
            <circle
              cx={x}
              cy={y}
              r="15"
              fill={distance === value ? yellow : paper}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              stroke="none"
              fill={ink}
              fontSize="15"
              fontWeight="bold"
            >
              {value}
            </text>
          </g>
        ))}
        {[-leftDistance, distance].map((meters) => {
          const { x, y } = position(meters);
          const force = meters < 0 ? leftForce : rightForce;
          const tip = y - 21;
          return (
            <g key={meters}>
              <path
                d={`M${x} ${tip - force / 4}V${tip}m-8-9 8 9 8-9`}
                stroke={ink}
                strokeWidth="5"
              />
              <text
                x={x}
                y={tip - force / 4 - 9}
                textAnchor="middle"
                fontSize="16"
                fontWeight="bold"
                fill={ink}
                stroke="none"
              >
                {force} N
              </text>
            </g>
          );
        })}
        <rect x="15" y="234" width="390" height="38" rx="18" fill={paper} />
        <text
          x="210"
          y="259"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
          stroke="none"
          fill={ink}
        >
          {left} N·m · {t < 2 / 3 ? "Held level" : outcome} · {right} N·m
        </text>
      </>
    );
  },
};
