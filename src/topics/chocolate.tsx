import { type Topic, paper, ink, yellow } from "./types";

const clamp = (x: number) => Math.min(1, Math.max(0, x));

function temper(t: number, reheat: number) {
  if (t < 1 / 3) {
    const temperature = 20 + 25 * clamp(4 * t);
    return {
      temperature,
      lowerMelting: clamp((28 - temperature) / 2),
      formV: clamp((34 - temperature) / 2),
    };
  }
  if (t < 2 / 3) {
    const temperature = 45 - 17 * clamp(4 * (t - 1 / 3));
    const seeds = clamp(12 * (t - 0.56));
    return { temperature, lowerMelting: seeds, formV: seeds };
  }
  const temperature = 28 + (reheat - 28) * clamp(4 * (t - 2 / 3));
  return {
    temperature,
    lowerMelting: clamp(29 - temperature),
    formV: clamp((34 - temperature) / 2),
  };
}

export const chocolate: Topic = {
  id: "chocolate",
  title: "Tempering dark chocolate",
  category: "Manufacturing",
  color: "#f4cfb7",
  summary:
    "The fat in chocolate can pack together in different ways. Choose a reheating temperature and see which cocoa butter crystals can survive.",
  steps: [
    [
      "Melt the old crystals",
      "The machine warms the chocolate to 45 °C. The cocoa butter melts and the old crystal patterns disappear.",
      "Melting tank",
    ],
    [
      "Make new seeds",
      "Stirring and cooling the chocolate to about 28 °C encourages tiny crystals to form. The gold diamonds represent a useful pattern called Form V. The pale circles represent less stable crystals.",
      "Crystal seeds",
    ],
    [
      "Warm just enough",
      "Reheating to about 31 °C melts less stable crystals while keeping Form V seeds. These guide crystallization as the chocolate sets. Try 36 °C to see what happens if the seeds melt too.",
      "Reheating",
    ],
  ],
  stepTimes: [0.27, 0.658, 0.95],
  parameter: ["Reheat target", 28, 36, 31, "°C"],
  fact: "Form V cocoa butter crystals help a chocolate bar develop a glossy surface and snap cleanly when you break it.",
  detail:
    "Cocoa butter can crystallize in six forms. Purdue Extension gives a melting range of 32–34 °C for Form V. This example follows the first three stages of a dark chocolate tempering cycle. The pale group represents lower-melting crystals collectively. Symbol visibility illustrates the sequence, not a measured fraction of crystals. Timings, paths and sizes are schematic. Formulation, cooling rate and mixing affect the actual result.",
  source: "https://extension.purdue.edu/extmedia/FS/FS-153-W.pdf",
  quiz: [
    "Why warm the chocolate gently after cooling it?",
    "To melt less stable crystals while keeping Form V seeds",
    "To boil the cocoa butter",
    "To turn the sugar into cocoa butter",
  ],
  labelPositions: [
    [91, 25],
    [221, 25],
    [335, 25],
  ],
  points: (t, target) => [
    [49, 142],
    [206, 153],
    [342, 214 - (temper(t, target).temperature - 20) * 5],
  ],
  describeReading(t, target) {
    const { temperature, lowerMelting, formV } = temper(t, target);
    return `${temperature.toFixed(1)} degrees Celsius. Lower-melting crystals ${lowerMelting > 0 ? "present" : "absent"}. Form V seeds ${formV > 0 ? "present" : "absent"}.`;
  },
  draw(t, target) {
    const { temperature, lowerMelting, formV } = temper(t, target);
    const level = 214 - (temperature - 20) * 5;
    const turn = 4 * Math.PI * t;
    return (
      <>
        <path
          d="M43 72V195Q43 224 72 224H253Q282 224 282 195V72"
          fill={paper}
          strokeWidth="5"
        />
        <path
          d="M52 100H273V195Q273 215 253 215H72Q52 215 52 195Z"
          fill="#6c392e"
        />
        <path d="M162 65V184" strokeWidth="7" stroke={ink} />
        <path
          d={`M${162 - 80 * Math.cos(turn)} 181H${162 + 80 * Math.cos(turn)}`}
          stroke={paper}
          strokeWidth="9"
        />
        <rect x="138" y="52" width="48" height="28" rx="7" fill={paper} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => {
          const x = 85 + (index % 5) * 38 + 9 * Math.sin(turn + index);
          const y =
            125 + Math.floor(index / 5) * 34 + 7 * Math.cos(turn + index);
          return index % 2 === 0 ? (
            <path
              key={index}
              d={`M${x} ${y - 11}l10 11-10 11-10-11Z`}
              opacity={formV}
              fill={yellow}
              strokeWidth="2"
            />
          ) : (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="8"
              opacity={lowerMelting}
              fill={paper}
              strokeWidth="2"
            />
          );
        })}
        <rect x="329" y="72" width="26" height="154" rx="13" fill={paper} />
        <path d={`M342 214V${level}`} stroke="#b4342c" strokeWidth="11" />
        <circle cx="342" cy="214" r="10" fill="#b4342c" stroke="none" />
        {[25, 30, 35, 40, 45].map((degrees) => (
          <g
            key={degrees}
            transform={`translate(357 ${214 - (degrees - 20) * 5})`}
          >
            <path d="M0 0h7" strokeWidth="2" />
            <text x="11" y="5" fill={ink} fontSize="14" stroke="none">
              {degrees}
            </text>
          </g>
        ))}
        <g fontSize="16" fontWeight="bold" fill={ink} stroke="none">
          <path
            d="M37 244l10 10-10 10-10-10Z"
            fill={yellow}
            stroke={ink}
            strokeWidth="2"
          />
          <text x="54" y="260">
            Form V
          </text>
          <circle
            cx="135"
            cy="254"
            r="8"
            fill={paper}
            stroke={ink}
            strokeWidth="2"
          />
          <text x="151" y="260">
            Less stable
          </text>
          <text x="342" y="260" textAnchor="middle">
            {temperature.toFixed(1)} °C
          </text>
        </g>
      </>
    );
  },
};
