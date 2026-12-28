import { type Topic, blue, ink, paper, range } from "./types";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const climbTime = (speed: number) => Math.round(1000 / speed);

function storm(t: number) {
  const growth = clamp(t * 3);
  const decay = clamp(3 * t - 2);
  const rising = 1 - clamp(decay * 4);
  const sinking = clamp((t - 1 / 3) * 9) * (1 - decay ** 2);
  const front = clamp((t - 0.44) * 2.5);
  return { growth, decay, rising, sinking, front };
}

export const thunderstorm: Topic = {
  id: "thunderstorm",
  title: "How thunderstorms grow",
  category: "Nature",
  color: "#c4dff8",
  summary:
    "A thunderstorm grows when warm, moist air rises. Follow one storm from a small cloud to a downpour and see how cool air cuts off its fuel.",
  steps: [
    [
      "Lift warm air",
      "In unstable air, a warm, moist pocket can keep rising once lifted. It expands and cools, and water vapor condenses into droplets. The rising current builds a towering cloud.",
      "Updraft",
    ],
    [
      "Watch rain fall",
      "Rain starts falling. Precipitation helps drag air down and evaporation cools it. This downdraft spreads along the ground while warm air still rises beside it.",
      "Downdraft",
    ],
    [
      "Cut off the warm air",
      "Cool air spreads ahead of the rain. Its leading edge is the gust front. As this cooler air takes over beneath the cloud, the supply of warm rising air is cut off. Rain eases and the storm fades.",
      "Gust front",
    ],
  ],
  stepTimes: [0.23, 0.54, 0.84],
  parameter: ["Updraft speed", 5, 20, 10, "m/s"],
  fact: "The cool gust you feel before rain reaches you can come from a thunderstorm’s downdraft spreading out along the ground.",
  detail:
    "This cross-section follows a single cell in weak wind shear. A real storm can contain several cells, and its gust front may trigger new ones. Red marks rising air and blue marks sinking and spreading air. The slider sets a hypothetical steady updraft speed. Dividing 1,000 meters by that speed estimates the time to rise 1 km. Cloud size, air paths and stage timing are illustrative. The diagram omits ice and electrical processes.",
  quiz: [
    "Which pair of air currents can coexist in a mature thunderstorm?",
    "A warm updraft and a cool downdraft",
    "Only an updraft",
    "Only a downdraft",
  ],
  source: "https://www.nssl.noaa.gov/education/svrwx101/thunderstorms/",
  labelPositions: [
    [80, 60],
    [339, 40],
    [81, 171],
  ],
  points(t) {
    return [
      [151, 158],
      [255, 155],
      [255 - 218 * storm(t).front, 222],
    ];
  },
  describeReading(t, speed) {
    const state =
      t < 1 / 3
        ? "Warm air rises."
        : t < 2 / 3
          ? "Rising and sinking currents coexist."
          : "Cool outflow cuts off the updraft.";
    return `${state} A steady rise at ${speed} meters per second would take about ${climbTime(speed)} seconds per kilometer.`;
  },
  draw(t, speed) {
    const { growth, decay, rising, sinking, front } = storm(t);
    const top = 112 - 77 * growth + 41 * decay;
    const left = 255 - 218 * front;
    const right = 255 + 137 * front;
    return (
      <>
        <path d="M12 232H408" strokeWidth="4" />
        <path
          d="M21 228L56 190L70 202L102 171L153 228Z"
          fill="#a1bd9c"
          strokeWidth="2"
        />
        <g
          opacity={1 - 0.75 * decay}
          transform={`translate(0 166) scale(1 ${(166 - top) / 131}) translate(0 -166)`}
        >
          <path
            d="M126 166 C82 163 91 124 121 125 Q101 63 147 59 C151 22 210 22 222 44 Q273 28 268 79 Q300 94 283 131 C321 122 334 165 294 166Z"
            fill={paper}
          />
          <path
            d="M119 161Q130 141 152 151Q170 118 210 146Q239 124 259 149Q290 138 303 161Z"
            stroke="none"
            fill="#bbc9dc"
          />
        </g>
        {rising > 0 && (
          <g data-air="up" stroke="#b53824" opacity={rising}>
            <path
              d={`M118 218Q151 213 151 174V${top + 33}`}
              strokeWidth="6"
              strokeDasharray="12 10"
              strokeDashoffset={-t * speed * 28}
            />
            <path d={`M142 ${top + 42}l9 -12 9 12`} strokeWidth="5" />
          </g>
        )}
        {sinking > 0 && (
          <g data-air="down" opacity={sinking}>
            {range(16).map((i) => (
              <path
                key={i}
                d={`M${196 + i * 7} ${168 + ((t * 265 + i * 17) % 50)}l-3 8`}
                stroke="#2868aa"
                strokeWidth="2"
              />
            ))}
            <path
              d="M255 100V213"
              stroke={blue}
              strokeWidth="7"
              strokeDasharray="12 10"
              strokeDashoffset={-t * 250}
            />
            <path d="M246 203l9 11 9 -11" stroke={blue} strokeWidth="5" />
          </g>
        )}
        {front > 0 && (
          <g data-air="out" opacity={1 - decay * 0.5}>
            <path
              d={`M${left} 230 Q${left + 5} 206 ${left + 16} 216 H${right} V230Z`}
              fill="#8cc5ef"
              stroke="none"
            />
            <path
              d={`M${left} 223H${right}`}
              stroke={blue}
              strokeDasharray="9 6"
              strokeWidth="4"
            />
            <path
              d={`M${left + 7} 216l-7 7 7 7 M${right - 7} 216l7 7 -7 7`}
              stroke={blue}
            />
          </g>
        )}
        <text
          x="210"
          y="262"
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          1 km rise at {speed} m/s ≈ {climbTime(speed)} s
        </text>
      </>
    );
  },
};
