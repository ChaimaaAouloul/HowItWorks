import { type Topic, range, paper, blue, yellow, ink, red } from "./types";

const travel = (t: number, stroke: number) =>
  stroke * Math.sin(Math.PI * t) ** 2;
const position = (t: number, stroke: number) => 65 + travel(t, stroke);

// A fixed tooth follows its tape sideways as the slider passes over it.
function offset(x: number, slider: number) {
  const u = Math.max(0, Math.min(1, (x - slider + 32) / 76));
  return 35 * u * u * (3 - 2 * u);
}

export const zipper: Topic = {
  id: "zipper",
  title: "Zippers",
  category: "Everyday objects",
  color: "#a5e1dc",
  summary:
    "One slider joins two rows of teeth on a jacket or backpack. Look through the cover to see how a Y-shaped channel closes the seam and opens it again.",
  steps: [
    [
      "Guide the tapes",
      "Pull right to close. The two fabric strips enter the wide end of the slider. Its outer walls guide the rows of teeth toward each other.",
      "Slider walls",
    ],
    [
      "Mesh the teeth",
      "A yellow tooth fits into the gap between two white teeth. Their shaped ends help keep the tapes together after the slider moves on.",
      "Meshed teeth",
    ],
    [
      "Separate the rows",
      "On the return trip, the narrow end takes in the joined chain. A central wedge guides the teeth apart into two separate paths.",
      "Wedge",
    ],
  ],
  stepTimes: [0.18, 0.5, 0.8],
  fact: "If a jacket zipper opens behind its slider, the teeth may no longer be lining up closely enough to engage.",
  detail:
    "This cutaway represents a discrete-tooth zipper. Each row is offset by half a tooth spacing along the seam. The diagram shows alignment from above and simplifies the three-dimensional projections and recesses that hold neighboring teeth together. The slider travel sets the maximum distance along a scale in millimeters. Fabric stretch and friction are omitted.",
  quiz: [
    "Which part guides the rows apart as you unzip?",
    "The wedge inside the slider",
    "The fabric tape alone",
    "The stop at the end",
  ],
  source: "https://www.ykk.com/english/ykk/tech/01.html",
  parameter: ["Maximum travel", 50, 290, 240, "mm"],
  points: (t, p) => [
    [position(t, p) + 22, 99],
    [position(t, p) - 55, 140],
    [position(t, p) + 27, 140],
  ],
  draw(t, p) {
    const slider = position(t, p);
    return (
      <>
        {[-1, 1].map((side) => {
          const edge = range(97)
            .map((i) => {
              const x = 18 + i * 4;
              return `${x},${140 + side * (17 + offset(x, slider))}`;
            })
            .join(" ");
          return (
            <g key={side}>
              <polyline points={edge} stroke={blue} strokeWidth="19" />
              <polyline
                points={edge}
                stroke={paper}
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              {range(19).map((i) => {
                const x = 25 + 20 * i + (side > 0 ? 10 : 0);
                return (
                  <path
                    key={x}
                    transform={`translate(${x} ${140 + side * offset(x, slider)}) scale(1 ${side})`}
                    d="M-8 15V7H-4V3H-5V-4H5V3H4V7H8V15Z"
                    fill={side > 0 ? paper : yellow}
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          );
        })}
        <g transform={`translate(${slider} 140)`}>
          <path
            d="M-39 -23C-2 -23 9 -57 45 -57V57C9 57 -2 23 -39 23Z"
            fill={paper}
            fillOpacity=".28"
          />
          <path
            d="M-39 -23C-2 -23 9 -57 45 -57M-39 23C-2 23 9 57 45 57"
            strokeWidth="7"
          />
          <path d="M5 0Q20 -13 40 -17V17Q20 13 5 0Z" fill={red} />
        </g>
        <text
          x="210"
          y="258"
          fontSize="16"
          textAnchor="middle"
          stroke="none"
          fill={ink}
          fontWeight="bold"
        >
          {Math.round(travel(t, p))} mm
        </text>
      </>
    );
  },
};
