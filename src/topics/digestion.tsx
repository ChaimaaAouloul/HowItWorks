import {
  type Topic,
  type Point,
  ink,
  paper,
  range,
  red,
  yellow,
} from "./types";

const phase = (value: number) => Math.max(0, Math.min(1, value));
const units = range(8);
const firstCut = 0.1;

function position(index: number, t: number): Point {
  const pair = Math.floor(index / 2);
  const side = index % 2 === 0 ? -1 : 1;
  const center = 210 + (pair - 1.5) * (48 + 40 * phase(5 * (t - firstCut)));
  const spacing = 12 + 8 * phase(8 * (t - 0.5));
  const y = 69 + 52 * phase(6 * t - 2) + 106 * phase(3 * t - 2);
  return [center + side * spacing, y];
}

export const digestion: Topic = {
  id: "digestion",
  title: "Digesting starch",
  category: "Human body",
  color: "#fce4d3",
  summary:
    "A piece of bread contains long chains of sugar units. Follow one unit as digestive enzymes free it and it passes through the small intestine’s lining into the blood.",
  steps: [
    [
      "Shorten the chain",
      "An enzyme called amylase begins cutting starch in your mouth. More amylase from the pancreas works in the small intestine. Here the pieces are pairs of sugar units called maltose.",
      "Starch unit",
    ],
    [
      "Split the pairs",
      "At the surface of the intestinal lining, maltase splits each maltose molecule into two glucose molecules. Now the sugars are small enough for absorption.",
      "Glucose",
    ],
    [
      "Cross the lining",
      "Transport proteins move individual glucose molecules into and out of lining cells. Glucose enters nearby blood vessels and travels toward the liver.",
      "Absorbed glucose",
    ],
  ],
  stepTimes: [0.04, 0.64, 0.99],
  parameter: ["Tracked unit", 1, 8, 4, "of 8"],
  fact: "The surface of the small intestine has tiny projections called microvilli. Enzymes on this brush border finish breaking down carbohydrates.",
  detail:
    "The model follows eight linked glucose units in an unbranched starch fragment. Amylase breaks internal bonds by hydrolysis. This example selects a path through maltose. Other products include maltotriose and fragments of branched starch. Maltase releases free glucose. Sodium-linked transport brings glucose into lining cells, and facilitated diffusion lets it leave toward the blood. The diagram compresses distances and omits the stomach and the spaces between cells and capillaries.",
  source:
    "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look",
  quiz: [
    "What crosses the lining after maltase acts on maltose?",
    "Individual glucose molecules",
    "Whole starch chains",
    "Pairs still joined as maltose",
  ],
  labelPositions: [
    [210, 23],
    [210, 23],
    [210, 23],
  ],
  points: (t, unit) => Array(3).fill(position(unit - 1, t)),
  draw(t, tracked) {
    return (
      <>
        <rect
          x="22"
          y="204"
          width="376"
          height="63"
          rx="22"
          fill="#f69c96"
          strokeWidth="2"
        />
        {range(8).map((i) => {
          const x = 34 + i * 44;
          return (
            <g key={i} transform={`translate(${x} 139)`}>
              <rect
                width="43"
                height="54"
                rx="9"
                fill={paper}
                strokeWidth="2"
              />
              <ellipse
                cx="12"
                cy="37"
                rx="6"
                ry="9"
                fill="#baacf9"
                strokeWidth="1.5"
              />
              {range(6).map((j) => (
                <path key={j} d={`M${5 + j * 6.5} 2v-7`} strokeWidth="2" />
              ))}
            </g>
          );
        })}
        <text
          x="210"
          y="256"
          fontSize="15"
          fontWeight="bold"
          fill={ink}
          textAnchor="middle"
          stroke="none"
        >
          Blood capillary
        </text>
        <g data-chain="">
          {range(7).map((i) => {
            const split = i % 2 === 0 ? 0.5 : firstCut;
            return (
              t < split && (
                <path
                  key={i}
                  d={`M${position(i, t)}L${position(i + 1, t)}`}
                  strokeWidth="5"
                />
              )
            );
          })}
        </g>
        {units.map((i) => {
          const [x, y] = position(i, t);
          const selected = i === tracked - 1;
          return (
            <circle
              key={i}
              data-unit={i + 1}
              cx={x}
              cy={y}
              r="9"
              strokeWidth={selected ? 3 : 1.5}
              fill={selected ? red : yellow}
            />
          );
        })}
      </>
    );
  },
};
