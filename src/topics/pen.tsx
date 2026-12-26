import { type Topic, range, paper, blue, yellow } from "./types";
const center = (t: number) => 99 + 222 * t;
export const pen: Topic = {
  id: "pen",
  title: "Ballpoint pens",
  category: "Everyday objects",
  color: "#b5ceff",
  summary:
    "A tiny ball rolls across paper, carrying ink from the refill to the page.",
  steps: [
    [
      "Feed the tip",
      "Ink from the reservoir reaches the back of a ball held inside the tip.",
      "Ink supply",
    ],
    [
      "Roll the ball",
      "Friction with the paper turns the ball as you write. The yellow spot shows its rotation.",
      "Rotating ball",
    ],
    [
      "Leave a mark",
      "A film of ink rides on the ball and transfers onto paper. Try a larger tip and compare the line.",
      "Ink trail",
    ],
  ],
  fact: "A ballpoint pen uses the same moving part both to pick up ink and to spread it on paper.",
  detail:
    "This enlarged cutaway assumes rolling without slipping. A point on the rim travels through an angle equal to writing distance divided by radius. A larger ball rotates fewer times over the same distance. Actual line width also depends on the socket, ink and pressure.",
  quiz: [
    "Which tip makes more rotations over the same distance?",
    "A smaller ball",
    "A larger ball",
    "Both always turn once",
  ],
  source: "https://patents.google.com/patent/US2390636A/en",
  parameter: ["Ball radius in model", 13, 27, 21, "px"],
  points: (t, r) => [
    [center(t), 85],
    [center(t), 220 - r],
    [(99 + center(t)) / 2, 220],
  ],
  draw(t, r) {
    const x = center(t);
    return (
      <>
        <rect x="20" y="220" width="380" height="38" rx="7" fill={paper} />
        <path stroke="#2936a2" strokeWidth={r * 0.35} d={`M99 220H${x}`} />
        <g transform={`translate(${x} ${220 - r})`}>
          <path
            fill={yellow}
            d={`M-44 -174H44V-77L${r + 5} 6H${-r - 5}L-44-77Z`}
          />
          <path fill="#2936a2" d={`M-28-174H28V-78L${r} 0H${-r}L-28-78Z`} />
          {range(3).map((i) => (
            <path
              key={i}
              stroke={paper}
              d={`M-6 ${-150 + ((t * 3 + i / 3) % 1) * 90}l6 6 6-6`}
            />
          ))}
          <circle r={r} fill={blue} />
          <circle
            r="4"
            cy={-r * 0.6}
            fill={yellow}
            transform={`rotate(${(((222 * t) / r) * 180) / Math.PI})`}
          />
        </g>
      </>
    );
  },
};
