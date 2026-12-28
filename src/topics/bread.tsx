import { type Point, type Topic, ink, paper, yellow } from "./types";

const pockets: Point[] = [
  [92, 165],
  [122, 150],
  [135, 179],
  [156, 160],
  [181, 139],
  [190, 176],
  [221, 156],
  [244, 134],
  [248, 179],
  [274, 153],
  [301, 168],
  [327, 161],
];

function loaf(t: number) {
  const rise = Math.min(1, 1.5 * t);
  return {
    height: 1 + 0.62 * rise,
    radius: 1 + 0.32 * rise,
    crust: Math.max(0, 3 * t - 2),
  };
}

const yAt = (y: number, height: number) => 198 - (198 - y) * height;

export const bread: Topic = {
  id: "bread",
  title: "Baking bread",
  category: "Manufacturing",
  color: "#f8d5ae",
  summary:
    "Look inside a loaf as it rises in the oven. Watch pockets of gas grow, then see the soft dough set into a springy crumb beneath the crust.",
  steps: [
    [
      "Warm the dough",
      "Dough goes into the oven with gas already trapped inside. Heat moves from the outside toward the middle.",
      "Gas pockets",
    ],
    [
      "Watch oven spring",
      "Warm gas expands and water vapor adds to the gas inside the pockets. Their flexible walls stretch and the loaf rises rapidly. Bakers call this oven spring.",
      "Stretching dough",
    ],
    [
      "Set the crumb",
      "Starches absorb water and swell as proteins set. The walls around the pockets become firm enough to hold their shape. The surface dries and browns.",
      "Crust",
    ],
  ],
  fact: "The soft part inside a loaf is called the crumb. Its holes mark places where gas pockets stretched the dough.",
  detail:
    "The view shows an already risen loaf in cross-section. Select a different pocket to compare its outline before and after expansion. The dashed ring marks its initial size and position. The shape changes are illustrative. Moisture, gas content and the strength of the dough all affect the final volume. Expansion, setting and browning overlap in real baking.",
  quiz: [
    "What makes the loaf grow during oven spring?",
    "Expanding gas pockets",
    "The baking tray grows",
    "The crust absorbs air from the oven",
  ],
  source: "https://bakerpedia.com/processes/baking/",
  parameter: ["Tracked pocket", 1, pockets.length, 7, ""],
  labelPositions: [
    [210, 31],
    [210, 31],
    [210, 31],
  ],
  points: (t, selected) => {
    const { height } = loaf(t);
    const [x, y] = pockets[selected - 1];
    return [
      [x, yAt(y, height)],
      [x + 10, yAt(y, height)],
      [210, yAt(110, height)],
    ];
  },
  draw(t, selected) {
    const { height, radius, crust } = loaf(t);
    const [x, y] = pockets[selected - 1];
    const top = yAt(110, height);
    const shoulder = yAt(150, height);
    const shape = `M58 198 Q47 ${shoulder} 84 ${shoulder - 12} C125 ${top - 3} 162 ${top} 210 ${top} S302 ${top} 336 ${shoulder - 12} Q373 ${shoulder} 362 198Z`;
    return (
      <>
        <rect x="25" y="198" width="370" height="13" rx="6" fill={paper} />
        <path d={shape} fill="#ffdf99" strokeWidth="5" />
        <path
          d={shape}
          stroke="#a45025"
          strokeWidth={4 + crust * 6}
          opacity={crust}
        />
        {pockets.map(([cx, cy], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={yAt(cy, height)}
            rx={(6 + (i % 4)) * radius}
            ry={(6 + (i % 3)) * radius}
            fill={i === selected - 1 ? yellow : paper}
            strokeWidth={i === selected - 1 ? 2.5 : 1}
          />
        ))}
        <ellipse
          cx={x}
          cy={y}
          rx={6 + ((selected - 1) % 4)}
          ry={6 + ((selected - 1) % 3)}
          strokeDasharray="3 3"
          strokeWidth="1.6"
        />
        <g
          stroke="none"
          fill={ink}
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="210" y="248">
            Pocket {selected} · dashed outline at start
          </text>
        </g>
      </>
    );
  },
};
