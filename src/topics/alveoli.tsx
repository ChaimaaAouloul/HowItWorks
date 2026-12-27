import { type Topic, range, paper, ink, yellow, blue, red } from "./types";

const incomingOxygen = 40;

export const alveoli: Topic = {
  id: "alveoli",
  title: "Gas exchange in the lungs",
  category: "Human body",
  color: "#ffd3be",
  summary:
    "A tiny air sac sits beside a tiny blood vessel. Watch oxygen enter the blood as carbon dioxide moves the other way.",
  steps: [
    [
      "Meet an air sac",
      "Each little air pocket is called an alveolus. Air and blood come very close here, separated by a thin wall.",
      "Alveolus",
    ],
    [
      "Follow oxygen",
      "The yellow pairs show oxygen. It moves into arriving blood when its share of the pressure is higher in the air sac. Lower the slider until the pressures match.",
      "Oxygen",
    ],
    [
      "Release carbon dioxide",
      "The blue trios represent carbon dioxide. Its pressure is higher in arriving blood than in the air sac, so it moves into the air you breathe out.",
      "Carbon dioxide",
    ],
  ],
  fact: "Red blood cells contain hemoglobin, a protein that picks up oxygen in the lungs and releases it to tissues around the body.",
  detail:
    "Each gas diffuses down its own partial pressure gradient. This close-up holds incoming blood at 40 mmHg for oxygen and 45 mmHg for carbon dioxide. Air-sac carbon dioxide stays at 40 mmHg. At the default oxygen pressure of 100 mmHg, the oxygen difference is 60 mmHg. The symbols show net transfer at the capillary entrance. Equal pressures give zero net transfer even though molecules still move both ways. Symbol counts illustrate changes within each gas and cannot be compared across gases.",
  quiz: [
    "What happens to net oxygen transfer when oxygen pressures match?",
    "It falls to zero",
    "It doubles",
    "It forces carbon dioxide into the blood",
  ],
  source:
    "https://openstax.org/books/biology-2e/pages/39-2-gas-exchange-across-respiratory-surfaces",
  parameter: ["Air sac oxygen pressure", 40, 100, 100, "mmHg"],
  points: () => [
    [79, 124],
    [143, 145],
    [279, 145],
  ],
  draw(t, p) {
    const difference = p - incomingOxygen;
    const count = Math.ceil(difference / 10);
    return (
      <>
        <path
          d="M72 141V111Q72 63 131 63H184V15H236V63H289Q348 63 348 111V141Z"
          fill={paper}
        />
        <rect x="15" y="147" width="390" height="77" rx="37" fill="#ffa59b" />
        {range(5).map((i) => (
          <g
            key={i}
            transform={`translate(${48 + ((i + 5 * t) % 5) * 65} 193) rotate(-16)`}
          >
            <ellipse rx="23" ry="13" fill={red} />
            <ellipse rx="11" ry="5" fill="#b63732" stroke="none" />
          </g>
        ))}
        <path
          d="M143 110V177M135 169L143 177L151 169"
          opacity={difference ? 1 : 0}
        />
        <path d="M279 177V110M271 118L279 110L287 118" />
        {range(count).map((i) => {
          const phase = (3 * t + Math.floor(i / 3) / 2) % 1;
          return (
            <g
              key={i}
              transform={`translate(${100 + (i % 3) * 43} ${108 + phase * 77})`}
              fill={yellow}
              strokeWidth="2"
            >
              <circle cx="-5" r="6" />
              <circle cx="5" r="6" />
            </g>
          );
        })}
        {range(2).map((i) => (
          <g
            key={i}
            transform={`translate(${254 + 50 * i} ${190 - 82 * ((3 * t + i / 2) % 1)})`}
            fill={blue}
            strokeWidth="2"
          >
            <circle cx="-10" r="5" />
            <circle r="6" />
            <circle cx="10" r="5" />
          </g>
        ))}
        <g
          fill={ink}
          stroke="none"
          fontWeight="bold"
          fontSize="15"
          textAnchor="middle"
        >
          <text x="143" y="90">
            O₂
          </text>
          <text x="279" y="90">
            CO₂
          </text>
          <text x="210" y="244">
            Blood →
          </text>
          <text x="210" y="272">
            O₂ pressure difference · {difference} mmHg
          </text>
        </g>
      </>
    );
  },
};
