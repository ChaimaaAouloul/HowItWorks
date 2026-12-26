import { type Topic, range, paper, red, blue, yellow } from "./types";
const displacement = (t: number, p: number) =>
  Math.sin(t * 6 * Math.PI) * p * 0.14;
export const speaker: Topic = {
  id: "speaker",
  title: "Speakers",
  category: "Technology",
  color: "#9fe4d9",
  summary:
    "A changing electric current moves a cone back and forth. The cone sends pressure waves into the air.",
  steps: [
    [
      "Move the coil",
      "A wire coil sits in a magnetic field. Current in the coil produces a force that reverses when the current reverses.",
      "Voice coil",
    ],
    [
      "Push the cone",
      "The coil is attached to a flexible cone. Turn up the amplitude and watch its travel grow.",
      "Cone",
    ],
    [
      "Pass the pressure along",
      "The dots represent air. They bunch together and spread apart in bands that move away from the cone.",
      "Air particles",
    ],
  ],
  fact: "A woofer has a large cone that can move lots of air to reproduce low notes.",
  detail:
    "In this slow-motion cross-section, air particles oscillate parallel to the direction the wave travels. With frequency fixed, a larger pressure amplitude generally makes a sound louder. Cone and particle travel are exaggerated. The actual sound field spreads in three dimensions.",
  quiz: [
    "What happens when current through the voice coil reverses?",
    "The magnetic force on it reverses",
    "The cone detaches",
    "The magnet disappears",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/22-7-magnetic-force-on-a-current-carrying-conductor",
  parameter: ["Signal amplitude", 0, 100, 70, "%"],
  points: (t, p) => [
    [117 + displacement(t, p), 121],
    [175 + displacement(t, p), 89],
    [306, 140],
  ],
  draw(t, p) {
    const x = displacement(t, p);
    return (
      <>
        <path fill={blue} d="M35 84H119V110H70V170H119V196H35Z" />
        <path fill="#76768d" d="M61 130H133V150H61Z" />
        <path
          fill={paper}
          d="M85 85L173 30H207L127 99ZM85 195L173 250H207L127 181Z"
        />
        <g transform={`translate(${x} 0)`}>
          <path
            fill={yellow}
            d="M94 116H144L203 38V242L144 164H94V154H140V126H94Z"
          />
          {range(6).map((i) => (
            <path key={i} d={`M${99 + i * 6} 116v10m0 28v10`} stroke={red} />
          ))}
          <path fill={paper} d="M203 111Q249 140 203 169Z" />
        </g>
        {range(11).map((i) => (
          <g
            key={i}
            transform={`translate(${240 + i * 15 + displacement(t - (37 + i * 15) / 360, p * 0.7)} 0)`}
          >
            {range(9).map((j) => (
              <circle
                key={j}
                cy={60 + 20 * j}
                r="3.6"
                fill={blue}
                stroke="none"
              />
            ))}
          </g>
        ))}
      </>
    );
  },
};
