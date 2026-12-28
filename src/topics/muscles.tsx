import { type Topic, blue, ink, paper, red, yellow } from "./types";

const elbow = { x: 184, y: 138 };

function forearm(angle: number, distance: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: elbow.x + distance * Math.sin(radians),
    y: elbow.y + distance * Math.cos(radians),
  };
}

export const muscles: Topic = {
  id: "muscles",
  title: "Opposing arm muscles",
  category: "Human body",
  color: "#f4ced1",
  summary:
    "Bend and straighten an elbow to see which muscle pulls the forearm in each direction. Muscles pull through tendons attached to bones.",
  steps: [
    [
      "Flex the elbow",
      "The biceps contracts and pulls the forearm closer to the upper arm. The elbow angle decreases as the hand moves upward.",
      "Biceps",
    ],
    [
      "Pause at the bend",
      "The arm reaches the chosen bend. Muscles can also produce tension while holding the arm still. Notice how the elbow stays in place.",
      "Elbow joint",
    ],
    [
      "Extend the elbow",
      "The triceps contracts to pull the forearm the other way. The biceps cannot push the forearm back to its starting position.",
      "Triceps",
    ],
  ],
  stepTimes: [0.2, 0.5, 0.8],
  fact: "The biceps is assisted by other flexors, including the brachialis and brachioradialis. The triceps helps straighten the elbow.",
  detail:
    "The diagram treats the arm as a single hinge with a fixed upper arm. The adjustable value is the maximum flexion shown, not the muscle force. Its contracting-muscle highlights show the direction of the active movement. Real elbow movement also involves other muscles, tendon paths, variable forces and joint limits. Both muscles may generate tension at once for control.",
  quiz: [
    "Which muscle can straighten the forearm after the biceps bends the elbow?",
    "Triceps",
    "Biceps alone",
    "Neither muscle",
  ],
  source:
    "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs",
  parameter: ["Maximum bend", 30, 120, 90, "°"],
  labelPositions: [
    [321, 39],
    [321, 190],
    [91, 39],
  ],
  points: () => [
    [207, 81],
    [elbow.x, elbow.y],
    [162, 82],
  ],
  draw(t, maximum) {
    const phase = Math.min(2, Math.floor(3 * t));
    const progress = Math.min(1, 3 * t, 3 * (1 - t));
    const angle = maximum * progress;
    const hand = forearm(angle, 78);
    const insertion = forearm(angle, 25);
    const extension = forearm(angle, -10);
    const action = ["Biceps flex", "Hold", "Triceps extend"][phase];
    const shortening = (20 * angle) / 120;
    const bicepsEnd = 115 - shortening;
    const tricepsEnd = 106 + shortening / 2;
    return (
      <>
        <rect x="27" y="21" width="366" height="212" rx="22" fill={paper} />
        <g stroke={ink} strokeLinecap="round" strokeWidth="17">
          <path d="M184 39V138" />
          <path d={`M${extension.x} ${extension.y} L${hand.x} ${hand.y}`} />
        </g>
        <path
          d={`M184 39 Q211 53 204 ${bicepsEnd} L${insertion.x} ${insertion.y}`}
          stroke={red}
          strokeWidth="4"
        />
        <path
          d={`M184 39 Q156 54 163 ${tricepsEnd} Q161 137 ${extension.x} ${extension.y}`}
          stroke={blue}
          strokeWidth="4"
        />
        <path
          d={`M200 56 Q213 78 204 ${bicepsEnd}`}
          stroke={phase === 0 ? red : "#d4a8a0"}
          strokeWidth={11 + shortening / 3}
          strokeLinecap="round"
        />
        <path
          d={`M168 56 Q155 77 163 ${tricepsEnd}`}
          stroke={phase === 2 ? blue : "#a5bbd8"}
          strokeWidth={17 - shortening / 3}
          strokeLinecap="round"
        />
        <circle cx={elbow.x} cy={elbow.y} r="8" fill={yellow} />
        <circle cx={hand.x} cy={hand.y} r="11" fill={paper} />
        <g stroke="none" fill={ink} fontSize="15" fontWeight="bold">
          <text x="61" y="75">
            Triceps
          </text>
          <text x="283" y="75">
            Biceps
          </text>
          <text x="63" y="167">
            Elbow
          </text>
        </g>
        <path
          d="M120 72L151 78M277 72L219 78M113 161L172 143"
          strokeWidth="2"
        />
        <rect x="62" y="237" width="296" height="31" rx="8" fill={paper} />
        <text
          x="210"
          y="258"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          stroke="none"
          fill={ink}
        >
          {action} · {Math.round(angle)}° bend
        </text>
      </>
    );
  },
};
