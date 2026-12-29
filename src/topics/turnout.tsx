import { type Topic, range, paper, ink, yellow, red } from "./types";

const rise = (x: number) => Math.max(x - 100, 0) ** 2 / 810;
const axle = (t: number) => 30 + 350 * t;

export const turnout: Topic = {
  id: "turnout",
  title: "Railway switches",
  category: "Transportation",
  color: "#c4dabb",
  summary:
    "A train has no steering wheel for choosing a track. Move a pair of tapered rails to guide a wheelset straight ahead or onto a branch.",
  steps: [
    [
      "Set the route",
      "Watch the narrow tips slide together before the wheels reach them. One blade rests against a fixed rail. The other leaves room for a wheel’s inner rim, called a flange.",
      "Switch blades",
    ],
    [
      "Follow the rails",
      "The connecting bar holds the blades in position. On route 1 the lower blade continues straight. On route 2 the upper blade curves toward the branch.",
      "Wheelset",
    ],
    [
      "Pass the crossing",
      "One curved rail meets a straight rail. Small gaps let wheel flanges pass through the crossing. The blades stay put while the wheels pass.",
      "Crossing",
    ],
  ],
  stepTimes: [0.16, 0.48, 0.76],
  fact: "The two movable rails are called points or switch blades. Their narrow ends are called toes.",
  detail:
    "This overhead diagram follows one axle approaching a facing-point turnout. The blades move before the axle arrives. Changing the route compares two journeys at the same instant. Real points are locked before a train crosses. The drawing exaggerates curvature, uses vertical spacing in place of a constant perpendicular gauge and simplifies the crossing nose, check rails and wheel profiles.",
  quiz: [
    "What changes to guide the train onto a different track?",
    "The position of the switch blades",
    "The spacing between the wheels",
    "The height of the sleepers",
  ],
  source: "https://www.youtube.com/watch?v=ZuR5QTlfOzk",
  parameter: ["Route", 1, 2, 2, ""],
  parameterText: (value) => (value === 1 ? "Straight" : "Branch"),
  points: (t, p) => [
    [111, 59],
    [axle(t), 59 + (p === 2 ? rise(axle(t)) : 0)],
    [280, 79],
  ],
  draw(t, p) {
    const branch = p === 2;
    const approach = Math.min(1, t / 0.16);
    const shift = 10 * (branch ? 1 - approach : approach);
    const x = axle(t);
    const y = 114 + (branch ? rise(x) : 0);
    return (
      <>
        <g transform="translate(0 -55)">
          <g stroke="#94785c" strokeWidth="10">
            {range(19).map((i) => {
              const pos = 15 + i * 21;
              return <path key={i} d={`M${pos} 80V${148 + rise(pos)}`} />;
            })}
          </g>
          <g strokeWidth="5">
            <path d="M6 94H407M6 134H100Q255 134 410 252.64" />
            <path d="M190 134H260M298 134H408M190 104Q226 112 262 126M297 142Q353 169 409 212" />
            <path d="M271 134H290M279 134L290 139" />
            <path d="M258 105H299M258 150L297 166" strokeWidth="3" />
            <path d={`M106 ${94 + shift}V${124 + shift}`} stroke={red} />
            <path
              d={`M100 ${94 + shift}Q145 ${94 + shift} 190 104M100 ${124 + shift}L190 134`}
            />
          </g>
          <g transform={`translate(${x} ${y})`}>
            <path d="M0 -20V20" strokeWidth="9" />
            {[-20, 20].map((offset) => (
              <rect
                key={offset}
                x="-14"
                y={offset - 7}
                width="28"
                height="14"
                rx="4"
                fill={yellow}
              />
            ))}
          </g>
        </g>
        <rect x="27" y="156" width="112" height="35" rx="16" fill={paper} />
        <text
          x="83"
          y="179"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          stroke="none"
          fill={ink}
        >
          {branch ? "2 · Branch" : "1 · Straight"}
        </text>
      </>
    );
  },
};
