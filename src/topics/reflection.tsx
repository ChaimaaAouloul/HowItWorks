import {
  type Topic,
  type Point,
  ink,
  blue,
  red,
  paper,
  yellow,
  range,
} from "./types";

const glassIndex = 1.5;
const degree = Math.PI / 180;
const critical = Math.asin(1 / glassIndex) / degree;

function ray(angle: number, distance: number, inAir = false): Point {
  return [
    210 + distance * Math.sin(angle * degree),
    136 + (inAir ? -1 : 1) * distance * Math.cos(angle * degree),
  ];
}

function airAngle(angle: number) {
  return angle > critical
    ? null
    : Math.asin(glassIndex * Math.sin(angle * degree)) / degree;
}

export const reflection: Topic = {
  id: "reflection",
  title: "Total internal reflection",
  category: "Physics",
  color: "#bce4df",
  summary:
    "Aim light from glass into air. Find the angle where the escaping beam disappears and all the light reflects back into the glass.",
  steps: [
    [
      "Send light toward air",
      "Light starts inside glass. Measure its angle from the dashed line perpendicular to the surface, called the normal.",
      "Incident ray",
    ],
    [
      "Find the threshold",
      "At the critical angle the transmitted ray would run along the surface. Compare 41° with 42° to cross that threshold in this glass.",
      "Glass–air boundary",
    ],
    [
      "Follow the reflected beam",
      "The reflected ray makes the same angle with the normal as the incoming ray. Above the threshold there is no traveling beam in air.",
      "Reflected ray",
    ],
  ],
  fact: "Optical fibers can guide light around gentle bends by total internal reflection at the boundary between a core and a surrounding layer with a lower refractive index.",
  detail:
    "Snell’s law gives sin θ_air = 1.50 sin θ_glass here. We assume glass of refractive index 1.50, air of index 1.00 and a flat, lossless surface. The critical angle is arcsin(1/1.50), about 41.81°. Above that angle an evanescent field extends a short way into air. The drawing shows ray directions and relative pulse speeds. Line thickness and marker size do not measure power.",
  quiz: [
    "What happens at 50° in this glass-to-air model?",
    "All light reflects back into glass",
    "The light travels straight into air",
    "The reflected ray vanishes",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection",
  parameter: ["Angle in glass", 1, 80, 50, "°"],
  describeReading(_, angle) {
    const outgoing = airAngle(angle);
    return outgoing === null
      ? "Total internal reflection. No light beam escapes into air."
      : `The refracted angle in air is ${outgoing.toFixed(1)} degrees.`;
  },
  labelPositions: [
    [334, 34],
    [334, 34],
    [334, 34],
  ],
  points: (_, angle) => [ray(-angle, 74), [210, 136], ray(angle, 74)],
  draw(t, angle) {
    const outgoing = airAngle(angle);
    const start = ray(-angle, 100);
    const end = ray(angle, 100);
    const spacing = 25;
    const pulses = (direction: number, inAir = false, incoming = false) => {
      const step = spacing * (inAir ? glassIndex : 1);
      return range(5).map((i) => {
        const offset = (4 * t) % 1;
        const distance = (i + (incoming ? 1 - offset : offset)) * step;
        if (distance > 100) return null;
        const [x, y] = ray(direction, distance, inAir);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="4.5"
            fill={yellow}
            strokeWidth="1.5"
          />
        );
      });
    };
    return (
      <>
        <path
          d="M10 136H410V266H10Z"
          fill={blue}
          fillOpacity=".25"
          stroke="none"
        />
        <path d="M10 136H410" />
        <path d="M210 20V241" strokeWidth="2" strokeDasharray="5 6" />
        <path d={`M${start}L210 136L${end}`} stroke={red} strokeWidth="6" />
        {outgoing !== null && (
          <path
            d={`M210 136L${ray(outgoing, 100, true)}`}
            stroke={blue}
            strokeWidth="5"
          />
        )}
        {pulses(-angle, false, true)}
        {pulses(angle)}
        {outgoing !== null && pulses(outgoing, true)}
        <circle cx={start[0]} cy={start[1]} r="8" fill={paper} />
        <g fill={ink} stroke="none" fontSize="15" fontWeight="bold">
          <text x="24" y="43">
            Air
          </text>
          <text x="24" y="68">
            {outgoing === null
              ? "No escaping beam"
              : `Refracted · ${outgoing.toFixed(1)}°`}
          </text>
          <text x="24" y="230">
            Glass
          </text>
          <text x="210" y="260" textAnchor="middle">
            Critical angle · {critical.toFixed(2)}°
          </text>
        </g>
      </>
    );
  },
};
