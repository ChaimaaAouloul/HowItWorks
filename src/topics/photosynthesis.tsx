import { type Topic, range, paper, ink, blue, yellow } from "./types";
export const photosynthesis: Topic = {
  id: "photosynthesis",
  title: "Photosynthesis",
  category: "Nature",
  color: "#bceba3",
  summary:
    "A leaf uses energy from sunlight to turn water and carbon dioxide into sugars. Oxygen escapes into the air.",
  steps: [
    [
      "Gather materials",
      "Water travels up from the roots. Carbon dioxide enters through tiny pores called stomata.",
      "Leaf vein",
    ],
    [
      "Capture light",
      "Chlorophyll absorbs light in chloroplasts. Light-powered reactions split water and release oxygen.",
      "Chloroplast",
    ],
    [
      "Build sugars",
      "The plant uses captured energy to turn carbon dioxide into small sugar molecules. Sugars can move from leaves to growing parts.",
      "Sugar transport",
    ],
  ],
  fact: "The oxygen released by a sunlit leaf comes from water molecules split during the light reactions.",
  detail:
    "The light reactions make ATP and NADPH. The Calvin cycle uses these to fix carbon from carbon dioxide. The dots represent flows through a leaf in daylight. A sugar beet, for example, stores sugar in its root. Changing light varies only the number of incoming light rays shown. Actual carbon uptake also depends on temperature, carbon dioxide and water.",
  quiz: [
    "Which molecule supplies the oxygen gas a leaf releases?",
    "Water",
    "Carbon dioxide",
    "Glucose",
  ],
  source:
    "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis",
  parameter: ["Light beams", 1, 7, 5, "rays"],
  points: () => [
    [174, 165],
    [247, 125],
    [129, 212],
  ],
  draw(t, p) {
    return (
      <>
        <circle cx="76" cy="62" r="33" fill={yellow} />
        <path d="M127 210Q83 49 336 60Q315 232 127 210Z" fill="#4dad71" />
        <path
          d="M83 252Q175 158 308 81M164 179L156 117M202 151L273 160M249 119V85"
          strokeWidth="6"
          stroke="#215940"
        />
        {range(4).map((i) => {
          const q = (t * 2 + i / 4) % 1;
          return (
            <g key={i}>
              <circle
                cx={80 + 101 * q}
                cy={244 - 91 * q}
                r="5"
                fill={blue}
                strokeWidth="1.5"
              />
              <circle
                cx={194 - 98 * q}
                cy={165 + 90 * q}
                r="5"
                fill={yellow}
                strokeWidth="1.5"
              />
            </g>
          );
        })}
        {range(p).map((i) => {
          const q = (t * 4 + i / p) % 1;
          return (
            <path
              key={i}
              stroke="#fffbd8"
              strokeWidth="5"
              d={`M${96 + 5 * i + (96 + 10 * i) * q} ${89 - i * 6 + 52 * q}l11 11`}
            />
          );
        })}
        <ellipse cx="247" cy="125" rx="46" ry="25" fill="#c0f19a" />
        {range(3).map((i) => (
          <g key={i} transform={`translate(${225 + i * 22} 125)`}>
            {range(4).map((j) => (
              <rect
                key={j}
                x="-8"
                y={j * 6 - 12}
                width="16"
                height="5"
                rx="2"
                fill="#378c57"
                strokeWidth="1.4"
              />
            ))}
          </g>
        ))}
        {range(3).map((i) => {
          const q = (t * 2 + i / 3) % 1;
          return (
            <g key={i}>
              <circle
                cx={380 - 77 * q}
                cy="110"
                r="5"
                fill={paper}
                strokeWidth="1.5"
              />
              <circle
                cx={271 + 82 * q}
                cy={169 + 48 * q}
                r="5"
                fill="#64d4ef"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
        <g fill={ink} fontSize="16" stroke="none" fontWeight="bold">
          <text x="351" y="95">
            CO₂
          </text>
          <text x="351" y="233">
            O₂
          </text>
          <text x="31" y="237">
            H₂O
          </text>
          <text x="125" y="257">
            Sugar
          </text>
        </g>
      </>
    );
  },
};
