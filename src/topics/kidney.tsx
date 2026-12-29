import { type Point, type Topic, blue, ink, paper, red } from "./types";

const tracks = [
  { name: "Red blood cell" },
  { name: "Water A" },
  { name: "Water B" },
];

function between(start: number, end: number, fraction: number) {
  return start + (end - start) * Math.min(1, Math.max(0, fraction));
}

// Follow a single particle. The two water paths illustrate possible fates.
function trace(t: number, track: number) {
  const x = between(32, 112, t * 4);
  if (t < 0.25) return { x, y: 86, stage: "Entering the filter in blood" };
  if (track === 1)
    return {
      x: between(112, 388, (t - 0.25) / 0.68),
      y: 86,
      stage: "Stays in blood",
    };
  if (t < 0.4)
    return {
      x,
      y: between(86, 188, (t - 0.25) / 0.15),
      stage: "Crossing the filter",
    };
  if (t < 0.6)
    return {
      x: between(112, 246, (t - 0.4) / 0.2),
      y: 188,
      stage: "In the tubule",
    };
  if (track === 3)
    return {
      x: between(246, 388, (t - 0.6) / 0.33),
      y: 188,
      stage: t < 0.93 ? "Continuing toward urine" : "Leaves in urine",
    };
  if (t < 0.77)
    return {
      x: 246,
      y: between(188, 86, (t - 0.6) / 0.17),
      stage: "Being reabsorbed",
    };
  return {
    x: between(246, 388, (t - 0.77) / 0.16),
    y: 86,
    stage: "Returns to blood",
  };
}

function channel(d: string, color: string) {
  return (
    <>
      <path d={d} strokeWidth="38" />
      <path d={d} strokeWidth="33" stroke={color} />
    </>
  );
}

export const kidney: Topic = {
  id: "kidney",
  title: "Kidney filtration",
  category: "Human body",
  color: "#f6d5ce",
  summary:
    "Your kidneys filter fluid from your blood, then take most of the water back. Follow a blood cell or one of two water molecules through a tiny filtering unit.",
  steps: [
    [
      "Keep cells in the blood",
      "Pressure pushes water and small dissolved substances through a filter called the glomerulus. A red blood cell is too large to pass through a healthy filter.",
      "Glomerulus",
    ],
    [
      "Collect the filtrate",
      "Follow water A or B. Each passes through the filter into a tiny tube. The fluid here still contains water and useful substances your body needs.",
      "Kidney tubule",
    ],
    [
      "Recover most water",
      "Water A crosses the tubule wall and returns to nearby blood vessels. Water B stays in the fluid and leaves in urine. Replay to follow the selected path.",
      "Reabsorption",
    ],
  ],
  parameter: ["Tracer", 1, 3, 2, ""],
  parameterText: (value) => tracks[value - 1].name,
  stepTimes: [0.2, 0.49, 0.96],
  source:
    "https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work",
  fact: "Each kidney contains about a million filtering units called nephrons.",
  detail:
    "The upper channel combines the glomerular capillaries and the downstream vessels beside the tubule. The lower channel simplifies the tubule and collecting duct. Water moves back by osmosis through the surrounding tissue into the circulation. The kidneys normally reabsorb most filtered water. The two water examples show different outcomes without representing their relative frequency. The diagram omits solute transport, secretion, hormones and the nephron’s loops.",
  quiz: [
    "Why is the amount of urine much smaller than the volume of fluid filtered?",
    "Most filtered water returns to the blood",
    "Red blood cells absorb all the urine",
    "Water cannot cross the filter",
  ],
  labelPositions: [
    [122, 25],
    [146, 232],
    [248, 25],
  ],
  points: (): Point[] => [
    [112, 66],
    [147, 207],
    [246, 108],
  ],
  describeReading(t, track) {
    return `${tracks[track - 1].name}. ${trace(t, track).stage}.`;
  },
  draw(t, track) {
    const { x, y, stage } = trace(t, track);
    return (
      <>
        {channel("M24 86H396", "#ff9990")}
        {channel("M112 188H396", "#ffe494")}
        <rect
          x="81"
          y="106"
          width="62"
          height="63"
          fill={paper}
          strokeWidth="2"
          rx="8"
        />
        <path d="M86 135H138M86 142H138" strokeDasharray="4 6" />
        <path
          d="M112 113V159m-6-7 6 7 6-7M246 162V113m-6 7 6-7 6 7"
          stroke={blue}
          strokeWidth="3"
        />
        {[86, 188].map((row) => (
          <path key={row} d={`M359 ${row - 6}l6 6-6 6`} strokeWidth="2" />
        ))}
        <g
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="346" y="55">
            Blood
          </text>
          <text x="346" y="229">
            Urine
          </text>
          <text x="210" y="267">
            {tracks[track - 1].name} · {stage}
          </text>
        </g>
        <g transform={`translate(${x} ${y})`}>
          {track === 1 ? (
            <>
              <ellipse rx="14" ry="10" fill={red} />
              <ellipse rx="7" ry="4" fill="#b4352f" stroke="none" />
            </>
          ) : (
            <>
              <circle r="9" fill={blue} />
              <circle cx="-3" cy="-3" r="2" fill={paper} stroke="none" />
            </>
          )}
        </g>
      </>
    );
  },
};
