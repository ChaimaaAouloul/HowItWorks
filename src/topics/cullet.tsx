import { type Topic, ink, paper, blue, range, red } from "./types";

const order = [4, 1, 6, 3, 0, 5, 2, 7];
const scanTime = (index: number) => 0.1 + index * 0.09;
const jetDelay = 0.025;
const collectionDelay = 0.19;

function sortPieces(t: number, ceramics: number) {
  let glass = 0;
  let rejected = 0;
  const pieces = order.map((rank, index) => {
    const ceramic = rank < ceramics;
    const sinceScan = t - scanTime(index);
    const elapsed = Math.min(sinceScan, collectionDelay);
    // Both streams follow the same fall until a short sideways impulse.
    const flight = Math.max(0, elapsed + 0.07) / 0.26;
    const deflection = ceramic
      ? Math.max(0, elapsed - jetDelay) / (collectionDelay - jetDelay)
      : 0;
    const collected = sinceScan >= collectionDelay;
    let x = 154 + 400 * elapsed + 108 * deflection;
    let y = 90 + 119 * flight ** 2;
    if (collected) {
      const slot = ceramic ? rejected++ : glass++;
      x = (ceramic ? 311 : 203) + (slot % 4) * 18;
      y = 211 - Math.floor(slot / 4) * 17;
    }
    return {
      x,
      y,
      ceramic,
      collected,
      blocking: ceramic && Math.abs(sinceScan) < 0.018,
      blowing: ceramic && sinceScan >= jetDelay && sinceScan < jetDelay + 0.032,
    };
  });
  return { pieces, glass, rejected };
}

export const cullet: Topic = {
  id: "cullet",
  title: "Sorting glass for recycling",
  category: "Manufacturing",
  color: "#c8ebdd",
  summary:
    "Crushed glass for remelting is called cullet. How can a recycling plant pick out tiny ceramic chips? Follow eight pieces through a light beam and a timed puff of air.",
  steps: [
    [
      "Look through the pieces",
      "The belt sends pieces past an infrared beam. In this example green glass lets enough light reach the detector below. An orange ceramic chip blocks the light.",
      "Infrared beam",
    ],
    [
      "Fire the air jet",
      "A shadow signals the control system. After a short delay the jet pushes the chip sideways. Glass keeps falling along its original path.",
      "Air nozzle",
    ],
    [
      "Collect the clean glass",
      "The bins separate the two streams. The glass can join other ingredients in a furnace to make new containers. Try adding ceramic chips and compare the counts.",
      "Glass bin",
    ],
  ],
  stepTimes: [0.1, 0.49, 0.98],
  parameter: ["Ceramic chips", 0, 8, 3, "of 8"],
  fact: "A piece of ceramic can survive the melting process as a hard inclusion that spoils a new bottle.",
  detail:
    "This optical sorter models a single row of eight pieces at fixed belt speed. Each falls under gravity after leaving the belt. A blocked beam triggers a sideways impulse when the piece reaches the nozzle. The red line represents invisible infrared light. Here the detector classifies every piece correctly. Actual transmission depends on material, color and thickness. The trajectories and timing are illustrative, and pieces are arranged in rows once collected.",
  quiz: [
    "Why does the sorter wait briefly before firing the jet?",
    "The detected chip needs time to reach the nozzle",
    "The ceramic has to melt first",
    "The glass needs time to become opaque",
  ],
  source: "https://doi.org/10.1002/9780470314098.ch23",
  points: () => [
    [154, 78],
    [132, 111],
    [230, 210],
  ],
  labelPositions: [
    [158, 24],
    [93, 24],
    [243, 24],
  ],
  describeReading(t, ceramics) {
    const { glass, rejected } = sortPieces(t, ceramics);
    return `Collected ${glass} glass pieces and ${rejected} ceramic chips. ${8 - glass - rejected} pieces remaining.`;
  },
  draw(t, ceramics) {
    const { pieces, glass, rejected } = sortPieces(t, ceramics);
    const blocked = pieces.some((p) => p.blocking);
    const blowing = pieces.some((p) => p.blowing);
    return (
      <>
        <rect x="8" y="98" width="116" height="23" rx="11" fill="#7f91a4" />
        {range(4).map((i) => (
          <g
            key={i}
            transform={`translate(${20 + 31 * i} 109) rotate(${(t * 400 * 180) / (Math.PI * 9)})`}
          >
            <circle r="9" fill={paper} strokeWidth="1.5" />
            <path d="M-6 0H6" strokeWidth="2" />
          </g>
        ))}
        <path
          d="M154 65V132"
          stroke={red}
          strokeWidth="5"
          opacity={blocked ? 0.15 : 0.85}
        />
        {blocked && <path d="M154 65V99" stroke={red} strokeWidth="5" />}
        <rect x="142" y="53" width="24" height="13" rx="3" fill={paper} />
        <rect
          x="142"
          y="132"
          width="24"
          height="14"
          rx="3"
          fill={blocked ? red : paper}
        />
        <path d="M74 178V141L125 112" stroke="#52687b" strokeWidth="10" />
        <path d="M124 105L138 106V115L124 122Z" fill={paper} />
        {blowing && (
          <path
            data-jet=""
            d="M139 110H166M139 105L165 100M139 115L165 120"
            stroke={blue}
            strokeWidth="3"
          />
        )}
        <path d="M191 177V222H270V177M294 192V222H378V192" strokeWidth="5" />
        {pieces.map(
          ({ x, y, ceramic, collected }, i) =>
            x >= 11 && (
              <path
                key={i}
                data-bin={
                  collected ? (ceramic ? "ceramic" : "glass") : undefined
                }
                transform={`translate(${x} ${y})`}
                d={
                  ceramic
                    ? "M-7 7L-5 -7L7 -3L5 7Z"
                    : "M-7 2L-3 -7L7 -4L4 7L-4 6Z"
                }
                strokeWidth="1.5"
                fill={ceramic ? "#ff8852" : "#27ae80"}
              />
            ),
        )}
        <g
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="74" y="199">
            {blowing ? "Air jet on" : "Air jet off"}
          </text>
          <text x="231" y="249">
            Glass · {glass}
          </text>
          <text x="338" y="249">
            Ceramic · {rejected}
          </text>
        </g>
      </>
    );
  },
};
