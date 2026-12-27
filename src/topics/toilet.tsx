import { type Topic, ink, paper, blue, yellow } from "./types";

const trap = "M229 178C262 181 250 140 282 140C313 140 318 173 331 205L351 241";
const drainProgress = (t: number) =>
  Math.max(0, Math.min(1, (t - 0.35) / 0.28));
const refillProgress = (t: number) =>
  Math.max(0, Math.min(1, (t - 0.67) / 0.31));

export const toilet: Topic = {
  id: "toilet",
  title: "Toilet flush",
  category: "Everyday objects",
  color: "#c3deff",
  summary:
    "Water from the tank fills a curved pipe and starts a siphon. Follow the water from the tank to the bowl, then see how the toilet refills and seals the drain.",
  steps: [
    [
      "Seal the drain",
      "At rest, water sits in the bowl and the low end of the curved trapway. That water forms a seal between the room and the drain.",
      "Water seal",
    ],
    [
      "Start a siphon",
      "The handle lifts the tank valve. A rush of water fills the trapway, pushing out air. Water falling down the far side draws water over the bend until air breaks the siphon.",
      "Trapway",
    ],
    [
      "Refill and stop",
      "As the bowl empties, the tank valve closes. The fill valve sends water into the tank and bowl. A rising float shuts off the supply once the tank is full.",
      "Float",
    ],
  ],
  stepTimes: [0, 0.53, 0.82],
  fact: "Some toilets rely on a siphon to help empty the bowl. Washdown designs use the push of water to clear the bowl over a short trap.",
  detail:
    "This model shows an illustrative gravity-fed siphonic toilet. A continuous water column spans the trapway during the siphon. Its outlet is lower than the bowl’s surface, so it can drain the bowl until air enters. The slider changes the stored volume represented by the tank water level. The timings and sizes are schematic, with no prediction of flow rate or flush performance.",
  quiz: [
    "What ends the siphon in a siphonic toilet?",
    "Air enters and breaks the water column",
    "The drainpipe turns upward",
    "The water in the tank gets warmer",
  ],
  source: "https://assist.kohler.com/en/toilets-and-seats/How-a-Toilet-Flushes",
  parameter: ["Water per flush", 4, 6, 5, "L"],
  points: (t, p) => [
    [229, 174],
    [284, 140],
    [119, 128 - p * 11 * (1 - drainProgress(t) + refillProgress(t))],
  ],
  draw(t, p) {
    const drain = drainProgress(t);
    const refill = refillProgress(t);
    const tankLevel = p * 11 * (1 - drain + refill);
    const bowlLevel =
      drain < 0.62
        ? 150 - (15 * drain) / 0.62
        : 135 + (48 * (drain - 0.62)) / 0.38 - 33 * refill;
    const siphoning = t >= 0.45 && t < 0.62;
    const filling = t > 0.67 && t < 0.98;
    const valveOpen = drain > 0 && drain < 1;
    return (
      <>
        <rect x="41" y="42" width="106" height="91" rx="9" fill={paper} />
        <rect
          x="47"
          y={128 - tankLevel}
          width="94"
          height={tankLevel}
          fill={blue}
          stroke="none"
        />
        <path d={valveOpen ? "M50 75L66 62L91 107" : "M50 62H66L91 119"} />
        <path
          d={valveOpen ? "M80 124L96 104" : "M80 124H102"}
          strokeWidth="6"
        />
        <path d="M119 56V122" strokeWidth="3" />
        <circle cx="119" cy={128 - tankLevel} r="9" fill={yellow} />
        <path d="M92 126V145H145" strokeWidth="13" />
        {valveOpen && (
          <path d="M92 126V145H145" stroke={blue} strokeWidth="8" />
        )}
        <path d={trap} strokeWidth="25" />
        <path d={trap} stroke={paper} strokeWidth="19" />
        <path
          d="M138 117H243Q250 150 229 178L221 187H174Q146 162 138 117Z"
          fill={paper}
        />
        <svg
          x="130"
          y={bowlLevel}
          width="155"
          height={190 - bowlLevel}
          viewBox={`130 ${bowlLevel} 155 ${190 - bowlLevel}`}
          overflow="hidden"
        >
          <path
            d="M141 119H240Q247 150 227 176L220 185H175Q149 162 141 119Z"
            fill={blue}
            stroke="none"
          />
          <path
            d="M215 178H229C262 181 250 140 282 140"
            stroke={blue}
            strokeWidth="18"
          />
        </svg>
        {(valveOpen || filling) && (
          <path
            d={`M145 141Q165 140 171 ${bowlLevel}`}
            stroke={blue}
            strokeWidth={valveOpen ? 8 : 4}
          />
        )}
        {siphoning && (
          <g>
            <path d={trap} stroke={blue} strokeWidth="17" />
            <path
              d={trap}
              stroke={paper}
              strokeWidth="3"
              strokeDasharray="3 14"
              strokeDashoffset={-270 * t}
            />
          </g>
        )}
        {filling && (
          <path
            d={`M106 52V${128 - tankLevel}`}
            stroke={blue}
            strokeWidth="6"
            strokeDasharray="5 8"
            strokeDashoffset={-170 * t}
          />
        )}
        <text
          x="344"
          y="267"
          textAnchor="middle"
          fontSize="16"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          Drain
        </text>
      </>
    );
  },
};
