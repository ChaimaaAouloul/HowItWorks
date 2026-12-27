import { type Topic, range, ink, paper, blue, red, yellow } from "./types";

function roller(
  x: number,
  y: number,
  radius: number,
  direction: number,
  t: number,
  color: string,
) {
  const rotation = direction * 360 * t;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
      <circle r={radius} fill={color} />
      <circle r="5" fill={paper} />
      <path d={`M10 0H${radius - 5}`} />
    </g>
  );
}

export const papermaking: Topic = {
  id: "papermaking",
  title: "Making paper",
  category: "Manufacturing",
  color: "#ffd2b8",
  summary:
    "Paper begins as a watery mixture of fibers. Follow one patch of the sheet as a screen, a press and heated cylinders remove water in three different ways.",
  steps: [
    [
      "Drain through a screen",
      "Cellulose fibers spread across a moving mesh. Water drains through the openings while the fibers collect into a wet sheet.",
      "Forming mesh",
    ],
    [
      "Squeeze out water",
      "Rollers squeeze the sheet against an absorbent fabric. Lower the water percentage leaving the press and watch how much less water the dryer has to remove.",
      "Press rolls",
    ],
    [
      "Evaporate what remains",
      "Hot cylinders transfer heat to the sheet. More water escapes as vapor. Our finished patch weighs 100 grams, including 5 grams of water.",
      "Heated rolls",
    ],
  ],
  fact: "A paper mill can turn old cardboard into pulp. The recovered fibers can become part of a new sheet.",
  detail:
    "This example tracks 95 g of dry fiber with no fiber losses. If water makes up fraction w of the total mass after pressing, the wet patch weighs 95/(1 − w) grams. The dryer removes that mass minus 100 g to reach 5% moisture by mass. Real machines use many cylinders, and final moisture depends on the product. The orange marker follows the sheet in a simplified straight path.",
  quiz: [
    "If the press squeezes out more water, what changes in the dryer for the same finished sheet?",
    "Less water needs to evaporate",
    "More water needs to evaporate",
    "More dry fiber is needed",
  ],
  source: "https://www.afandpa.org/news/2025/how-paper-made-today",
  parameter: ["Water after pressing", 45, 65, 50, "%"],
  points: () => [
    [95, 149],
    [202, 108],
    [325, 181],
  ],
  draw(t, water) {
    const evaporated = 95 / (1 - water / 100) - 100;
    return (
      <>
        <path d="M20 82H56L76 133H20Z" fill={blue} />
        <path d="M23 145H401" strokeWidth="9" />
        <path d="M23 145H401" stroke={paper} strokeWidth="5" />
        <path d="M22 120L163 141H22Z" fill="#82c9ef" strokeWidth="1.5" />
        {range(10).map((i) => {
          const f = (i / 10 + 3 * t) % 1;
          return (
            <path
              key={i}
              d={`M${27 + 124 * f} ${129 + 10 * f}l7 ${i % 2 ? 2 : -2}`}
              stroke={paper}
            />
          );
        })}
        <path d="M25 151H155" strokeDasharray="4 5" />
        {range(7).map((i) => {
          const fraction = (3 * t + i * 0.37) % 1;
          return (
            <path
              key={i}
              d={`M${33 + i * 18} ${158 + fraction * 47}v6`}
              stroke={blue}
              strokeWidth="5"
              opacity={1 - fraction}
            />
          );
        })}
        {roller(202, 110, 30, -2, t, yellow)}
        {roller(202, 180, 30, 2, t, yellow)}
        <path
          d="M202 145H329"
          stroke={blue}
          strokeWidth="4"
          opacity={(water - 40) / 30}
        />
        {roller(289, 180, 30, 2, t, red)}
        {roller(354, 180, 30, 2, t, red)}
        {range(3).map((i) => {
          const f = (i / 3 + t * 2) % 1;
          return (
            <path
              key={i}
              d={`M${291 + i * 30} ${134 - 42 * f}q-8 -7 0 -14t0 -14`}
              opacity={((1 - f) * evaporated) / 175}
              strokeWidth="5"
              stroke={blue}
            />
          );
        })}
        <circle cx={24 + 375 * t} cy="145" r="7" fill={red} />
        <text
          x="210"
          y="247"
          textAnchor="middle"
          fontSize="16"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          {evaporated.toFixed(1)} g
        </text>
        <text
          x="210"
          y="265"
          textAnchor="middle"
          fontSize="13"
          fill={ink}
          stroke="none"
        >
          evaporated
        </text>
      </>
    );
  },
};
