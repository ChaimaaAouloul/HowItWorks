import { type Topic, blue, ink, paper, range, red, yellow } from "./types";

const span = 200;
const load = 20;
const leftTower = 96;
const rightTower = 324;
const middle = (leftTower + rightTower) / 2;
const towerTop = 62;
const deck = 166;
const cableY = (x: number, sag: number) =>
  towerTop + 1.8 * sag * (1 - ((x - middle) / (middle - leftTower)) ** 2);
const hangers = range(9).map(
  (i) => leftTower + ((i + 1) * (rightTower - leftTower)) / 10,
);

export const suspension: Topic = {
  id: "suspension",
  title: "Suspension bridges",
  category: "Infrastructure",
  color: "#ded9f2",
  summary:
    "Follow the weight of a bridge deck through its hangers, main cables, towers and anchors. Try pulling the main cable flatter to see how much harder it must pull.",
  steps: [
    [
      "Load the deck",
      "The deck has its own weight and also carries traffic. This model spreads the load evenly along the span.",
      "Deck",
    ],
    [
      "Hang the deck",
      "Vertical hangers pull upward on the deck. The deck pulls downward on the hangers, which pass the load into the main cables.",
      "Hangers",
    ],
    [
      "Pull along the cables",
      "The main cables carry the load in tension. A flatter cable needs a stronger horizontal pull to support the same weight.",
      "Main cable",
    ],
    [
      "Carry forces into the ground",
      "The cables push down on the towers where they bend over the tops. Anchor blocks hold the ends against the pull of the cables.",
      "Tower and anchor",
    ],
  ],
  fact: "With the same span and evenly spread load, halving the cable sag doubles the horizontal part of the cable tension.",
  detail:
    "Cable sag is the vertical drop from tower top to the lowest point of the cable. For a flexible cable carrying a uniform vertical load of w per metre of horizontal span L, the horizontal tension component is wL²/(8 × sag). The model represents one cable with a 200 m span and a 20 kN/m load. It uses a parabolic shape and omits cable weight, wind, deck stiffness and tower movement. Moving highlights trace the load path, and the drawing exaggerates vertical distances.",
  quiz: [
    "What happens to horizontal cable tension if you halve the sag while keeping the load and span fixed?",
    "It doubles",
    "It halves",
    "It stays the same",
  ],
  source:
    "https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_(Udoeyo)/01%3A_Chapters/1.06%3A_Arches_and_Cables",
  parameter: ["Cable sag", 10, 40, 25, "m"],
  labelPositions: [
    [329, 26],
    [86, 26],
    [329, 26],
    [86, 26],
  ],
  points: (_, sag) => [
    [182, deck],
    [233, (cableY(233, sag) + deck) / 2],
    [268, cableY(268, sag)],
    [leftTower, 135],
  ],
  draw(t, sag) {
    const bottom = cableY(middle, sag);
    const mainCable = `M${leftTower} ${towerTop} Q153 ${bottom} ${middle} ${bottom} Q267 ${bottom} ${rightTower} ${towerTop}`;
    const sideSpans = `M${leftTower} ${towerTop} L28 181 M${rightTower} ${towerTop} L392 181`;
    const down = (x: number, top: number, base: number) =>
      `M${x} ${top}V${base}m-5 -5l5 5 5 -5`;
    const phase = Math.min(3, Math.floor(t * 4));
    const offset = -80 * (t * 4 - phase);
    const pull = (load * span ** 2) / (8 * sag);
    return (
      <>
        <path d="M0 204H66L92 222H328L354 204H420" fill={paper} />
        <path d="M92 222H328L346 208H74Z" fill="#a9d7f2" strokeWidth="0" />
        <g fill={paper}>
          <rect x="11" y="172" width="34" height="34" rx="4" />
          <rect x="375" y="172" width="34" height="34" rx="4" />
        </g>
        {[leftTower, rightTower].map((x) => (
          <path
            key={x}
            d={`M${x - 10} 222L${x - 6} 56H${x + 6}L${x + 10} 222Z`}
            fill={paper}
          />
        ))}
        <g stroke={blue} strokeWidth="2">
          {hangers.map((x) => (
            <path key={x} d={`M${x} ${deck}V${cableY(x, sag)}`} />
          ))}
        </g>
        <path d={sideSpans} stroke={ink} strokeWidth="5" />
        <path d={mainCable} stroke={ink} strokeWidth="5" />
        <rect x="32" y={deck} width="356" height="10" rx="3" fill={blue} />
        {phase === 0 && (
          <g
            stroke={red}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {[130, 170, 210, 250, 290].map((x) => {
              const delta = 4 * Math.sin(Math.PI * 4 * t);
              return <path key={x} d={down(x, 178 + delta, 198 + delta)} />;
            })}
          </g>
        )}
        {phase === 1 && (
          <g
            stroke={red}
            strokeWidth="3"
            strokeDasharray="5 10"
            strokeDashoffset={offset}
          >
            {hangers.map((x) => (
              <path key={x} d={`M${x} ${deck}V${cableY(x, sag)}`} />
            ))}
          </g>
        )}
        {phase === 2 && (
          <g
            stroke={yellow}
            strokeWidth="3"
            strokeDasharray="8 10"
            strokeDashoffset={offset}
          >
            <path
              d={`M${middle} ${bottom}Q153 ${bottom} ${leftTower} ${towerTop}`}
            />
            <path
              d={`M${middle} ${bottom}Q267 ${bottom} ${rightTower} ${towerTop}`}
            />
          </g>
        )}
        {phase === 3 && (
          <>
            <path
              d={sideSpans}
              stroke={yellow}
              strokeWidth="3"
              strokeDasharray="8 10"
              strokeDashoffset={offset}
            />
            <g
              stroke={red}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={down(leftTower - 18, 96, 129)} />
              <path d={down(rightTower + 18, 96, 129)} />
            </g>
          </>
        )}
        <path
          d={`M163 ${towerTop}H202M196 ${towerTop}V${bottom}M190 ${bottom}H202`}
          stroke={ink}
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <text
          x="174"
          y="53"
          textAnchor="middle"
          fill={ink}
          stroke="none"
          fontSize="14"
        >
          Sag
        </text>
        <rect x="32" y="233" width="356" height="33" rx="9" fill={paper} />
        <text
          x="210"
          y="255"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          stroke="none"
          fill={ink}
        >
          Horizontal cable pull · {Math.round(pull)} kN
        </text>
      </>
    );
  },
};
