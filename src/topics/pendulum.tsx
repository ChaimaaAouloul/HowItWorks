import { type Topic, red, blue, paper, ink, range } from "./types";
const period = (length: number) => 2 * Math.PI * Math.sqrt(length / 9.81);
const angle = (time: number, length: number) =>
  0.38 * Math.cos((2 * Math.PI * 12 * time) / period(length));
const bob = (x: number, t: number, length: number) => {
  const a = angle(t, length),
    r = 93 + length * 50;
  return [x + r * Math.sin(a), 51 + r * Math.cos(a)] as const;
};
export const pendulum: Topic = {
  id: "pendulum",
  title: "Pendulums",
  category: "Physics",
  color: "#fdd996",
  summary:
    "Gravity pulls a swinging weight back toward the middle. Compare a fixed pendulum with one you can lengthen.",
  steps: [
    [
      "Start above the center",
      "Both bobs start at rest, tilted to the right. Gravity has a component pulling each bob toward its lowest point.",
      "Pivot",
    ],
    [
      "Pass the center",
      "The bob speeds up as it descends. It moves fastest at the bottom and slows as it climbs the other side.",
      "Adjustable bob",
    ],
    [
      "Compare the periods",
      "A period is one complete back-and-forth swing. Shorten the blue pendulum and compare its swing with the red reference.",
      "Period",
    ],
  ],
  fact: "A pendulum clock’s regular swings give the mechanism a repeating signal to count.",
  detail:
    "The small-angle approximation gives T = 2π√(L/g). This model uses g = 9.81 m/s² and starts both bobs at the same angle. Rod lengths are drawn with a visual offset to keep the shortest rod visible. One playback window lasts 12 simulated seconds before resetting.",
  quiz: [
    "Which length gives a longer period?",
    "A longer pendulum",
    "A shorter pendulum",
    "Length makes no difference",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
  parameter: ["Adjustable length", 20, 200, 150, "cm"],
  points: (t, p) => [[306, 51], [...bob(306, t, p / 100)], [306, 250]],
  draw(t, p) {
    const lengths = [1, p / 100];
    return (
      <>
        <path d="M48 34H372V53H48Z" fill={paper} />
        {range(2).map((i) => {
          const cx = i ? 306 : 114,
            length = lengths[i],
            [x, y] = bob(cx, t, length),
            color = i ? blue : red;
          return (
            <g key={i}>
              <path d={`M${cx} 56V225`} strokeDasharray="6 8" opacity=".4" />
              <path d={`M${cx} 51L${x} ${y}`} strokeWidth="6" />
              <circle cx={cx} cy="51" r="10" fill={color} />
              <circle cx={x} cy={y} r="16" fill={color} />
              <path d={`M${x - 7} ${y - 6}q4-4 8-4`} stroke={paper} />
              <rect
                x={cx - 64}
                y="232"
                width="128"
                height="34"
                rx="17"
                fill={paper}
              />
              <text
                x={cx}
                y="254"
                fontSize="15"
                fontWeight="bold"
                textAnchor="middle"
                stroke="none"
                fill={ink}
              >
                {i ? "Blue" : "Red"} · {period(length).toFixed(2)} s
              </text>
            </g>
          );
        })}
      </>
    );
  },
};
