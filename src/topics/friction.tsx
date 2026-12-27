import { type Topic, blue, red, ink, yellow, paper, range } from "./types";

const mass = 10;
const gravity = 10;
const staticLimit = mass * gravity * 0.5;
const kinetic = mass * gravity * 0.3;

function motion(time: number, peak: number) {
  const push = time * peak;
  const sliding = push > staticLimit;
  const friction = sliding ? kinetic : push;
  // Two seconds per ramp. After breakaway acceleration increases linearly.
  const elapsed = sliding ? 2 * (time - staticLimit / peak) : 0;
  const distance =
    (elapsed ** 2 * (staticLimit - kinetic)) / (2 * mass) +
    (peak * elapsed ** 3) / (12 * mass);
  return { push, friction, sliding, x: 116 + 72 * distance };
}

export const friction: Topic = {
  id: "friction",
  title: "Friction",
  category: "Physics",
  color: "#f1dcad",
  summary:
    "Push a crate gently and it stays put. Increase the push and watch the moment the floor can no longer hold it still.",
  steps: [
    [
      "Start pushing",
      "The blue arrow shows a growing push to the right. The floor pushes back to the left where it touches the crate.",
      "Crate",
    ],
    [
      "Balance the forces",
      "Static friction adjusts to match your push up to 50 newtons in this example. The two arrows stay equally long until the crate slips.",
      "Floor contact",
    ],
    [
      "Break away",
      "Try a peak push of 100 newtons. Once the crate starts moving, friction drops to 30 newtons. The extra force speeds up the crate.",
      "Sliding surface",
    ],
  ],
  fact: "When you walk without slipping, static friction helps you move forward. Your foot pushes the ground backward and the ground pushes you forward.",
  detail:
    "The model ramps up a horizontal force over two simulated seconds, then resets. With a 10 kg crate and g rounded to 10 m/s², the normal force is 100 N. Example coefficients are 0.5 for static friction and 0.3 for kinetic friction. Acceleration after breakaway is the net force divided by mass.",
  quiz: [
    "If you push with 20 N and the crate stays still, how strong is friction here?",
    "20 N",
    "50 N",
    "0 N",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
  parameter: ["Peak push", 0, 100, 80, "N"],
  points(t, p) {
    const { x } = motion(t, p);
    return [
      [x, 130],
      [x, 172],
      [x - 30, 172],
    ];
  },
  draw(t, p) {
    const { push, friction, x, sliding } = motion(t, p);
    return (
      <>
        <rect x="25" y="172" width="370" height="22" fill={paper} rx="4" />
        {range(15).map((i) => (
          <path key={i} d={`M${35 + i * 24} 187l7 -7`} />
        ))}
        <g transform={`translate(${x} 0)`}>
          <rect x="-37" y="98" width="74" height="74" fill={yellow} rx="4" />
          <path d="M-28 107L28 163M28 107L-28 163" opacity=".45" />
          {push > 0 && (
            <path
              d={`M0 117h${push}l-8 -6m8 6l-8 6`}
              stroke={blue}
              strokeWidth="6"
            />
          )}
          {friction > 0 && (
            <path
              d={`M0 163h-${friction}l8 -6m-8 6l8 6`}
              stroke={red}
              strokeWidth="6"
            />
          )}
        </g>
        <g
          fill={ink}
          stroke="none"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="210" y="78">
            {sliding ? "Sliding" : "At rest"}
          </text>
          <text x="210" y="220">
            Push {push.toFixed(1)} N · Friction {friction.toFixed(1)} N
          </text>
        </g>
      </>
    );
  },
};
