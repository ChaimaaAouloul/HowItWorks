import { type Topic, blue, ink, paper, range, yellow } from "./types";

const warp = range(8).map((index) => 70 + index * 40);
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const raised = (end: number, pick: number) => end % 2 === (pick - 1) % 2;

function weave(t: number, pick: number) {
  const opening = Math.min(clamp(5 * t), clamp(6 * (0.84 - t)));
  const insertion = clamp(3.8 * (t - 1 / 3));
  const beat = clamp(4 * (t - 0.72));
  const start = pick % 2 ? 45 : 375;
  const shuttle = start + (420 - 2 * start) * insertion;
  return { opening, insertion, beat, start, shuttle, y: 161 + 24 * beat };
}

function reading(t: number, pick: number) {
  const { insertion, beat } = weave(t, pick);
  const crossing =
    pick % 2 ? "under odd and over even" : "over odd and under even";
  const stage =
    insertion === 0
      ? "Opening the shed."
      : insertion < 1
        ? `Shuttle moving ${pick % 2 ? "left to right" : "right to left"}.`
        : beat === 0
          ? "Shuttle has crossed. New weft lies in the shed."
          : beat < 1
            ? "Reed moving the new weft toward the cloth."
            : "New weft packed against the cloth.";
  return `Pick ${pick}. Weft passes ${crossing} warp threads. ${stage}`;
}

export const loom: Topic = {
  id: "loom",
  title: "Weaving on a loom",
  category: "Manufacturing",
  color: "#e9c8a8",
  summary:
    "A loom turns yarn into cloth by threading one strand across many others. Watch the shuttle cross, then change the pick to reverse which strands go over and under.",
  steps: [
    [
      "Open a shed",
      "Loops called heddles lift alternate warp threads. Viewed from the end, you can see an opening between the raised and lowered threads.",
      "Shed",
    ],
    [
      "Pass the shuttle",
      "The shuttle carries the weft through the opening. It goes below the raised threads and above the lowered threads.",
      "Shuttle",
    ],
    [
      "Pack the weft",
      "The reed pushes the new weft against the cloth. On the next pick, the other set of warp threads rises and the shuttle returns.",
      "Reed",
    ],
  ],
  stepTimes: [0.22, 0.48, 0.98],
  fact: "A single pass of the weft is called a pick. The working edge where the reed packs each new pick is called the fell.",
  detail:
    "This model shows plain weave, with one warp thread up and the next down. A shuttle carries one pick through the shed. On each return trip the warp groups swap, so neighboring picks have opposite over-under patterns. The end view shows the shed height and the overhead view shows the interlacing. The model omits yarn tension, heddle drives, cloth take-up and changes at the edge where the shuttle turns.",
  quiz: [
    "What changes on the next pick in plain weave?",
    "The other set of warp threads rises",
    "The warp becomes the weft",
    "The reed carries the shuttle",
  ],
  source: "https://www.nps.gov/articles/000/glossary-of-weaving-terms.htm",
  parameter: ["Pick number", 1, 6, 3, ""],
  describeReading: reading,
  labelPositions: [
    [85, 110],
    [287, 110],
    [271, 267],
  ],
  points(t, pick) {
    const { shuttle, y } = weave(t, pick);
    return [
      [89, 60],
      [shuttle, 60],
      [310, y - 7],
    ];
  },
  draw(t, pick) {
    const { opening, insertion, beat, start, shuttle, y } = weave(t, pick);
    return (
      <>
        <g stroke="none" fill={ink} fontSize="13" fontWeight="bold">
          <text x="28" y="21">
            END VIEW
          </text>
          <text x="28" y="137">
            OVERHEAD VIEW
          </text>
        </g>
        <path d="M39 60H381" strokeDasharray="3 6" strokeOpacity=".45" />
        {warp.map((x, index) => (
          <circle
            key={x}
            cx={x}
            cy={60 + (raised(index, pick) ? -28 : 16) * opening}
            r="5"
            fill={blue}
            strokeWidth="1.4"
          />
        ))}
        {beat === 0 && (
          <>
            <path
              d={`M${start} 60H${shuttle}`}
              stroke={yellow}
              strokeWidth="5"
            />
            <path
              d={`M${shuttle - 13} 60L${shuttle - 6} 54H${shuttle + 6}L${shuttle + 13} 60L${shuttle + 6} 66H${shuttle - 6}Z`}
              fill={yellow}
              strokeWidth="1.4"
            />
          </>
        )}
        {warp.map((x) => (
          <path key={x} d={`M${x} 148V251`} stroke={blue} strokeWidth="7" />
        ))}
        {range(pick - 1).map((index) => (
          <path
            key={index}
            d={`M45 ${196 + 10 * index}H375`}
            stroke={yellow}
            strokeWidth="7"
          />
        ))}
        {insertion > 0 && (
          <path
            d={`M${start} ${y}H${shuttle}`}
            stroke={yellow}
            strokeWidth="7"
          />
        )}
        {warp.map((x, index) => (
          <path
            key={x}
            d={[
              ...range(pick - 1).flatMap((line) => {
                const row = 196 + 10 * line;
                return raised(index, pick - 1 - line)
                  ? [`M${x} ${row - 4}v8`]
                  : [];
              }),
              ...(insertion > 0 &&
              Math.min(start, shuttle) <= x &&
              x <= Math.max(start, shuttle) &&
              raised(index, pick)
                ? [`M${x} ${y - 5}v10`]
                : []),
            ].join(" ")}
            stroke={blue}
            strokeWidth="7"
          />
        ))}
        <path d={`M40 ${y - 7}H380`} stroke={ink} strokeWidth="4" />
        <path
          d={`M42 ${y - 7}H378`}
          stroke={paper}
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />
      </>
    );
  },
};
