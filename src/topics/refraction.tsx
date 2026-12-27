import { type Topic, type Point, blue, red, ink, paper, yellow } from "./types";

const degree = Math.PI / 180;
const waterIndex = 1.333;
const transmitted = (angle: number) =>
  Math.asin(Math.sin(angle * degree) / waterIndex);

function alongRay(angle: number, distance: number): Point {
  return [210 + distance * Math.sin(angle), 140 + distance * Math.cos(angle)];
}

export const refraction: Topic = {
  id: "refraction",
  title: "Light entering water",
  category: "Physics",
  color: "#c4e7ff",
  summary:
    "Why does a straw look bent in a glass? Light changes direction as it crosses between air and water. Aim a beam and follow its path.",
  steps: [
    [
      "Aim the beam",
      "The dashed line meets the surface at a right angle. Scientists call it the normal. Measure the angle from this line to the incoming beam.",
      "Incoming ray",
    ],
    [
      "Cross the surface",
      "Light travels more slowly in water. Watch the yellow pulses get closer together as they cross the surface at the same rate.",
      "Boundary",
    ],
    [
      "Compare angles",
      "The beam bends toward the normal in water. Set the angle to zero and the light goes straight through, even as it slows down.",
      "Refracted ray",
    ],
  ],
  fact: "Light from the underwater part of a straw bends away from the normal on its way to your eyes. That part appears shifted relative to the dry end.",
  detail:
    "Snell’s law gives n₁ sin θ₁ = n₂ sin θ₂. We approximate the refractive indices of air and fresh water as 1 and 1.333. The model slows the motion for viewing and preserves the speed ratio because light travels at c/n. It follows only the transmitted beam and uses a single color of light.",
  quiz: [
    "What happens when light enters water along the normal?",
    "It slows down and goes straight ahead",
    "It speeds up and turns sideways",
    "It keeps the same speed",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction",
  parameter: ["Angle in air", 0, 80, 45, "°"],
  points: (_, angle) => [
    alongRay(angle * degree, -78),
    [210, 140],
    alongRay(transmitted(angle), 78),
  ],
  draw(t, angle) {
    const incoming = angle * degree;
    const outgoing = transmitted(angle);
    const start = alongRay(incoming, -120);
    const end = alongRay(outgoing, 120);
    return (
      <>
        <path
          d="M10 140H410V258Q410 274 394 274H26Q10 274 10 258Z"
          fill={blue}
          fillOpacity=".35"
          stroke="none"
        />
        <path d="M10 140H410" />
        <path d="M210 12V268" strokeDasharray="5 6" strokeWidth="2" />
        <path d={`M${start}L210 140L${end}`} stroke={red} strokeWidth="8" />
        {angle > 0 && (
          <path
            d={`M210 101A39 39 0 0 0 ${alongRay(incoming, -39)} M210 179A39 39 0 0 0 ${alongRay(outgoing, 39)}`}
            strokeWidth="2"
          />
        )}
        <g stroke="none" fill={ink} fontSize="16" fontWeight="bold">
          <text x="295" y="103">
            Air · {angle}°
          </text>
          <text x="24" y="184">
            Water · {(outgoing / degree).toFixed(1)}°
          </text>
        </g>
        {Array.from({ length: 7 }, (_, i) => {
          const distance = ((i + 4 * t) % 7) * 40 - 120;
          const [x, y] =
            distance < 0
              ? alongRay(incoming, distance)
              : alongRay(outgoing, distance / waterIndex);
          return (
            <circle key={i} cx={x} cy={y} r="6" strokeWidth="2" fill={yellow} />
          );
        })}
        <circle cx={start[0]} cy={start[1]} r="10" fill={paper} />
      </>
    );
  },
};
