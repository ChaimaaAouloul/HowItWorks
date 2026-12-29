import { type Topic, blue, ink, paper, range, red } from "./types";

const sea = 18;
const shore = 210;

function parcel(turn: number) {
  const angle = turn * Math.PI * 2;
  return {
    x: shore + 146 * Math.sin(angle),
    y: 118 + 67 * Math.cos(angle),
    angle:
      (Math.atan2(-67 * Math.sin(angle), 146 * Math.cos(angle)) * 180) /
      Math.PI,
  };
}

export const breeze: Topic = {
  id: "breeze",
  title: "Sea and land breezes",
  category: "Nature",
  color: "#c9e7ee",
  summary:
    "At a coast, warmer land can draw in cooler air from the sea. Let the land cool below the water and watch the circulation reverse.",
  steps: [
    [
      "Warm one surface",
      "Land often heats faster than water during the day. Air over the warmer surface warms and expands, changing the pressure difference across the coast.",
      "Surface temperatures",
    ],
    [
      "Follow the surface wind",
      "Near the surface, the breeze flows toward the warmer side, where air rises. Try cooling the land below the water to see the breeze blow offshore instead.",
      "Surface flow",
    ],
    [
      "Close the loop",
      "Air returns aloft and sinks on the cooler side. With equal surface temperatures, this model has no local breeze. Other weather can still bring wind.",
      "Return flow",
    ],
  ],
  stepTimes: [0.2, 0.56, 0.9],
  fact: "A sea-breeze front can lift warm, moist air enough to help trigger afternoon showers or thunderstorms near the coast.",
  detail:
    "Differential heating expands the warmer air column, producing a pressure difference at height. The resulting redistribution of air can create lower pressure near the surface on the warmer side. The diagram assembles a cross-section of this thermally driven circulation. The 18 °C sea is fixed for comparison. The arrows illustrate direction at every nonzero contrast. They do not predict speed, depth or how far inland the breeze will go. Background winds, terrain, moisture and Earth's rotation are omitted.",
  source: "https://www.weather.gov/chs/science",
  quiz: [
    "Which way does the near-surface breeze go when the land is cooler than the water?",
    "From land toward the sea",
    "From sea toward the land",
    "Straight upward along the shoreline",
  ],
  parameter: ["Land minus sea temperature", -8, 12, 8, "°C"],
  labelPositions: [
    [207, 267],
    [209, 156],
    [209, 26],
  ],
  points: () => [
    [shore, 219],
    [shore, 185],
    [shore, 51],
  ],
  describeReading(_, difference) {
    const temperatures = `Sea ${sea} degrees Celsius. Land ${sea + difference} degrees Celsius.`;
    if (difference === 0)
      return temperatures + " No temperature-driven breeze in this model.";
    const surface = difference > 0 ? "sea to land" : "land to sea";
    const rising = difference > 0 ? "land" : "sea";
    return `${temperatures} Surface breeze from ${surface}. Air rises over the ${rising}.`;
  },
  draw(t, difference) {
    const direction = Math.sign(difference);
    const shownArrows =
      t < 1 / 3 ? [] : t < 2 / 3 ? [0, 0.25, 0.75] : range(8).map((i) => i / 8);
    const waterColor = difference < 0 ? "#e3b28b" : "#a6d9ef";
    const landColor = difference > 0 ? "#f2b482" : "#b5cfb0";
    return (
      <>
        <path d="M0 220H210V280H0Z" fill={waterColor} stroke="none" />
        <path
          d="M210 220Q249 202 276 216Q319 196 368 208L420 193V280H210Z"
          fill={landColor}
          stroke="none"
        />
        <path
          d="M0 220H210Q249 202 276 216Q319 196 368 208L420 193"
          fill="none"
          strokeWidth="2"
        />
        <path
          d="M22 230q7-5 14 0t14 0m97 18q7-5 14 0t14 0"
          stroke={blue}
          strokeWidth="2"
        />
        <g
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
        >
          <text x="100" y="251">
            Sea · {sea} °C
          </text>
          <text x="320" y="251">
            Land · {sea + difference} °C
          </text>
        </g>
        {direction !== 0 && t >= 2 / 3 && (
          <ellipse
            cx={shore}
            cy="118"
            rx="146"
            ry="67"
            strokeDasharray="3 5"
            strokeOpacity=".36"
          />
        )}
        {direction !== 0 &&
          shownArrows.map((phase) => {
            const { x, y, angle } = parcel(phase);
            return (
              <path
                key={phase}
                d="M-13 0H13M6 -5l7 5-7 5"
                transform={`translate(${x} ${y}) rotate(${angle + (direction < 0 ? 180 : 0)})`}
                stroke={phase === (direction > 0 ? 0.25 : 0.75) ? red : blue}
                strokeWidth="3"
              />
            );
          })}
        {direction !== 0 &&
          t >= 2 / 3 &&
          range(4).map((index) => {
            const { x, y } = parcel(index / 4 + direction * 2 * (t - 2 / 3));
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                fill={paper}
                strokeWidth="1.4"
              />
            );
          })}
        {direction === 0 && (
          <text
            x={shore}
            y="108"
            textAnchor="middle"
            fill={ink}
            stroke="none"
            fontSize="16"
            fontWeight="bold"
          >
            No local breeze
          </text>
        )}
      </>
    );
  },
};
