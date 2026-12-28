import { type Topic, blue, ink, paper, range, red, yellow } from "./types";

const lensX = 170;
const retina = 333;
const retinaDistance = 0.017;
const eyePower = 1 / retinaDistance;
function focus(t: number, distance: number) {
  const accommodation = Math.max(0, Math.min(1, 3 * t - 1));
  const objectPower = 100 / distance;
  const power = eyePower + accommodation * objectPower;
  const imageDistance = 1 / (power - objectPower);
  const focusX = lensX + ((retina - lensX) * imageDistance) / retinaDistance;
  return { accommodation, power, focusX, imageDistance };
}

export const vision: Topic = {
  id: "vision",
  title: "How the eye focuses",
  category: "Human body",
  color: "#f7dfd5",
  summary:
    "Move a book closer and your eye has to bend its light more strongly. Watch the lens change shape so the picture lands on the retina.",
  steps: [
    [
      "Bring an object closer",
      "Light from a nearby object spreads out more before it reaches the eye. With the eye still relaxed, the rays reach the retina before coming to a point. The dashed rays show where they would meet.",
      "Light enters",
    ],
    [
      "Round the lens",
      "The ciliary muscle contracts, easing the pull of the fibers around the lens. The lens rounds out and bends the rays more strongly.",
      "Flexible lens",
    ],
    [
      "Focus on the retina",
      "The lens increases its power just enough to bring the rays together at the retina. This adjustment is called accommodation.",
      "Retina",
    ],
  ],
  stepTimes: [0.15, 0.5, 0.84],
  parameter: ["Object distance", 25, 200, 25, "cm"],
  fact: "The cornea bends much of the light entering the eye. The lens changes the total focusing power as you look from far to near.",
  detail:
    "We combine the cornea and lens into a thin optical system 17 mm from the retina. When the eye is relaxed its power is 1/0.017 ≈ 58.8 diopters. To bring a nearby object into focus the total power increases by the reciprocal of the object distance in meters. The ray directions after the optical system follow that thin-lens model. The incoming path and lens shape are schematic, and real eyes can vary in their ability to focus close up.",
  quiz: [
    "How does a healthy eye adjust to focus on a nearer object?",
    "The lens becomes rounder",
    "The lens becomes flatter",
    "The retina moves back",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/26-1-physics-of-the-eye",
  labelPositions: [
    [81, 24],
    [169, 24],
    [329, 24],
  ],
  points: () => [
    [73, 117],
    [170, 139],
    [333, 139],
  ],
  describeReading(t, distance) {
    const { power, imageDistance } = focus(t, distance);
    const behind = (imageDistance - retinaDistance) * 1000;
    return `Optical power ${power.toFixed(1)} diopters. ${behind < 0.005 ? "Focused on the retina." : `The focus is ${behind.toFixed(2)} millimeters behind the retina.`}`;
  },
  draw(t, distance) {
    const { accommodation, power, focusX, imageDistance } = focus(t, distance);
    const y = 139;
    const width = 10 + 12 * accommodation * (25 / distance);
    const gap = (imageDistance - retinaDistance) * 1000;
    return (
      <>
        <path
          d="M333 139C333 249 167 248 112 171Q72 139 112 107C167 30 333 29 333 139Z"
          fill={paper}
        />
        <path d="M296 77Q371 136 296 201" stroke={red} strokeWidth="9" />
        <path
          d="M114 113L143 123M114 165L143 155"
          stroke={ink}
          strokeWidth="7"
        />
        <ellipse
          cx={lensX}
          cy={y}
          rx={width}
          ry="46"
          strokeWidth="2"
          fill="#aedbff"
        />
        <path
          d="M133 101L163 98 M133 177L163 180"
          stroke="#9f73b7"
          strokeWidth="4"
        />
        {range(3).map((i) => {
          const offset = (i - 1) * 30;
          const retinaY = y + (offset * (focusX - retina)) / (focusX - lensX);
          const startY = y + offset * (1 - 8.4 / distance);
          return (
            <g key={i}>
              <path
                d={`M18 ${startY}L${lensX} ${y + offset}L${retina} ${retinaY}`}
                stroke={blue}
                strokeWidth="2.5"
              />
              {gap > 0.005 && (
                <path
                  d={`M${retina} ${retinaY}L${focusX} ${y}`}
                  stroke={blue}
                  strokeDasharray="3 3"
                  strokeWidth="1.7"
                />
              )}
            </g>
          );
        })}
        <circle cx={focusX} cy={y} r="3.5" fill={yellow} strokeWidth="1.5" />
        <g
          fill={ink}
          stroke="none"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="103" y="257">
            {power.toFixed(1)} diopters
          </text>
          <text x="306" y="257">
            {gap < 0.005
              ? "Focus on retina"
              : `${gap.toFixed(2)} mm behind retina`}
          </text>
        </g>
      </>
    );
  },
};
