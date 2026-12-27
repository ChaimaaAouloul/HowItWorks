import { type Topic, ink, paper, red, blue, yellow } from "./types";

const angle = (t: number) => (t - 0.2) * Math.PI * 2;
const radius = 64;

export const motor: Topic = {
  id: "motor",
  title: "Electric motors",
  category: "Machines",
  color: "#ffd59a",
  summary:
    "A magnetic field pushes on two sides of a wire loop. A rotating switch swaps the current direction every half turn so the shaft keeps turning the same way.",
  steps: [
    [
      "Push opposite ways",
      "Look along the shaft. The field points from north to south. Current comes toward you at the dot and goes away at the cross. The left wire is pushed up and the right wire down.",
      "Wire loop",
    ],
    [
      "Coast past vertical",
      "After a quarter turn from horizontal the forces would point straight through the shaft. The turning effect drops to zero. The rotor’s momentum carries it through.",
      "Shaft",
    ],
    [
      "Swap connections",
      "Two fixed brushes touch the split copper ring. As the halves trade brushes, the current in each wire reverses. Watch the yellow wire change from a cross to a dot.",
      "Split ring",
    ],
  ],
  stepTimes: [0.2, 0.45, 0.7],
  fact: "A single loop can get stuck if it starts at a dead spot. Practical brushed motors use several coils at different angles for smoother starting.",
  detail:
    "This end view shows a single-turn DC motor. In a uniform field B, the torque magnitude is IAB |cos θ| for current I, loop area A and rotation θ from the horizontal position shown. Here B is 0.5 T and A is 0.01 m². The animation prescribes a steady rotation to isolate the changing torque. It assumes instant switching and ignores friction and back EMF.",
  quiz: [
    "Why do the brushes and split ring reverse the loop current?",
    "To keep the torque in the same direction",
    "To reverse the permanent magnets",
    "To make the loop larger",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-2/pages/11-5-force-and-torque-on-a-current-loop",
  parameter: ["Loop current", 1, 10, 6, "A"],
  points: (t) => [
    [210 + radius * Math.cos(angle(t)), 135 + radius * Math.sin(angle(t))],
    [210, 135],
    [225, 151],
  ],
  draw(t, current) {
    const phase = angle(t);
    const horizontal = Math.cos(phase);
    const switching = Math.abs(horizontal) < 1e-9;
    const torque = 5 * current * Math.abs(horizontal);
    return (
      <>
        <rect x="13" y="72" width="53" height="126" rx="8" fill={red} />
        <rect x="354" y="72" width="53" height="126" rx="8" fill={blue} />
        <g
          fontWeight="bold"
          textAnchor="middle"
          fontSize="21"
          fill={ink}
          stroke="none"
        >
          <text x="39" y="142">
            N
          </text>
          <text x="380" y="142">
            S
          </text>
          <text x="210" y="260" fontSize="16">
            {torque.toFixed(1)} mN·m
          </text>
        </g>
        {[93, 135, 177].map((y) => (
          <path
            key={y}
            transform={`translate(0 ${y})`}
            d="M76 0H344m-8 -5l8 5l-8 5"
            strokeWidth="1.5"
            opacity=".5"
          />
        ))}
        <g transform="translate(210 135)">
          <path d="M-43 -6H-25V6H-43ZM25 -6H43V6H25Z" fill={ink} />
          <g transform={`rotate(${360 * (t - 0.2)})`}>
            <path d="M-64 0H64" strokeWidth="8" />
            <path d="M-3 -25A25 25 0 0 0 -3 25Z" fill={paper} />
            <path d="M3 -25A25 25 0 0 1 3 25Z" fill={yellow} />
            <circle r="9" fill={ink} />
          </g>
          {[-1, 1].map((side) => {
            const x = side * radius * horizontal;
            const y = side * radius * Math.sin(phase);
            return (
              <g key={side} transform={`translate(${x} ${y})`}>
                <circle r="13" fill={side > 0 ? yellow : paper} />
                {!switching && (
                  <>
                    {x > 0 ? (
                      <path d="M-5 -5L5 5M-5 5L5 -5" />
                    ) : (
                      <circle r="4" fill={ink} />
                    )}
                    <path
                      transform={`scale(1 ${Math.sign(x)})`}
                      d={`M0 16v${current * 3}m-5 -5l5 5l5 -5`}
                      strokeWidth="4"
                    />
                  </>
                )}
              </g>
            );
          })}
        </g>
      </>
    );
  },
};
