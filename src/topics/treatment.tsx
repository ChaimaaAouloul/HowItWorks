import { type Topic, blue, ink, paper, range } from "./types";

const phase = (value: number) => Math.max(0, Math.min(1, value));
const filterPath = "M212 120 H323 V139";

export const treatment: Topic = {
  id: "treatment",
  title: "Drinking water treatment",
  category: "Infrastructure",
  color: "#c9efe6",
  summary:
    "How does a town remove bits of dirt from river water? Follow the particles as they clump together, sink or get caught in a filter.",
  steps: [
    [
      "Make larger clumps",
      "A treatment plant adds chemicals that help tiny particles stick together. Gentle mixing brings them into contact. The bigger clumps are called flocs.",
      "Forming floc",
    ],
    [
      "Let gravity separate them",
      "In quiet water the heavier flocs sink to the bottom as sludge. The upper water becomes clearer, though some fine particles remain.",
      "Sinking floc",
    ],
    [
      "Filter the upper water",
      "Water above the sludge flows through a bed of sand. Watch the two remaining specks get trapped while water continues through the gravel below.",
      "Sand filter",
    ],
  ],
  stepTimes: [0.26, 0.56, 0.98],
  fact: "Clear water can still carry germs. Many utilities disinfect water after filtration, for example with chlorine.",
  detail:
    "Coagulation helps particles stick, flocculation grows the clumps, and sedimentation separates them by gravity. The model combines mixing and settling in one batch tank. Each group of four brown dots forms one floc. Two extra specks illustrate filtration. The counts, settling times and capture depths are illustrative. Real plants choose additional treatment based on source water quality.",
  quiz: [
    "Why form larger flocs before settling?",
    "They sink more readily",
    "They turn into clean water",
    "They rise into the outlet",
  ],
  source:
    "https://www.cdc.gov/drinking-water/about/how-water-treatment-works.html",
  parameter: ["Clumps formed", 1, 6, 4, "flocs"],
  labelPositions: [
    [128, 26],
    [128, 26],
    [349, 26],
  ],
  points: (t) => [
    [121, 105],
    [121, 105 + 105 * phase(3 * t - 1)],
    [352, 166],
  ],
  draw(t, groups) {
    const clustering = phase(3 * t);
    const sinking = phase(3 * t - 1);
    const flow = phase(3 * t - 2);
    const surface = 77 + 34 * flow;

    const centers = [
      [121, 105],
      [64, 133],
      [180, 151],
      [92, 169],
      [151, 137],
      [201, 94],
    ];
    return (
      <>
        <path d="M34 63V224H232V63" strokeWidth="6" />
        <rect
          x="37"
          y={surface}
          width="192"
          height={221 - surface}
          fill="#81cefa"
          stroke="none"
        />
        <path d={`M37 ${surface}H229`} stroke={blue} />
        {centers.slice(0, groups).map(([x, y], i) => (
          <g
            key={i}
            data-floc={i}
            transform={`translate(${x} ${y + (210 - y) * sinking})`}
          >
            {range(4).map((j) => {
              const angle = (j * Math.PI) / 2 + clustering * Math.PI;
              const radius = 18 - 13 * clustering;
              return (
                <circle
                  key={j}
                  cx={radius * Math.cos(angle)}
                  cy={radius * Math.sin(angle)}
                  r="4"
                  fill="#965328"
                  strokeWidth="1.2"
                />
              );
            })}
          </g>
        ))}
        <path d="M276 102V224H370V102" strokeWidth="6" />
        <rect
          x="279"
          y="139"
          width="88"
          height="82"
          stroke="none"
          fill="#81cefa"
        />
        <rect
          x="279"
          y="153"
          width="88"
          height="34"
          fill="#ffda81"
          strokeWidth="1.5"
        />
        {range(3).map((row) =>
          range(9).map((col) => (
            <circle
              key={col}
              cx={284 + 9.6 * col}
              cy={160 + 10 * row}
              r="2"
              fill="#a66b24"
              stroke="none"
            />
          )),
        )}
        {range(7).map((i) => (
          <circle
            key={i}
            cx={285 + 12.5 * i}
            cy="194"
            r="6"
            fill={paper}
            strokeWidth="1.5"
          />
        ))}
        <path d={filterPath} strokeWidth="16" stroke={ink} />
        <path d={filterPath} strokeWidth="11" stroke={paper} />
        <path
          d={filterPath}
          pathLength="1"
          strokeWidth="10"
          stroke="#81cefa"
          strokeDasharray={`${phase(flow * 1.5)} 1`}
        />
        {range(2).map((i) => {
          const distance = phase(flow / 0.92) * (153 + 21 * i) - 13 * i;
          return (
            <circle
              key={i}
              data-speck={i}
              cx={
                Math.min(323, 212 + distance) -
                i * phase((distance - 130) / 20) * 8
              }
              cy={120 + Math.max(0, distance - 111)}
              r="3.5"
              strokeWidth="1.2"
              fill="#965328"
            />
          );
        })}
        {flow > 0.65 &&
          range(3).map((i) => (
            <path
              key={i}
              transform={`translate(${295 + 28 * i} ${204 + 6 * phase((flow - 0.65) / 0.35)})`}
              d="M0 -4V6 M-4 2L0 6L4 2"
              strokeWidth="2"
            />
          ))}
        <g
          fontWeight="bold"
          fontSize="15"
          fill={ink}
          stroke="none"
          textAnchor="middle"
        >
          <text x="133" y="254">
            Settling tank
          </text>
          <text x="323" y="254">
            Filter bed
          </text>
        </g>
      </>
    );
  },
};
