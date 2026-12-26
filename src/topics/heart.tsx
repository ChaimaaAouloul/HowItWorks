import { type Topic, red, paper, ink, range } from "./types";
const vesselIn = "M96 37V64Q96 94 138 111";
const vesselOut = "M224 109Q273 81 273 56V28";
export const heart: Topic = {
  id: "heart",
  title: "The heartbeat",
  category: "Human body",
  color: "#ffbcbf",
  summary:
    "One-way valves keep blood moving forward. Watch the left ventricle fill from the left atrium and pump into the aorta.",
  steps: [
    [
      "Fill the ventricle",
      "During ventricular relaxation the mitral valve opens. Blood enters from the atrium while the aortic valve stays closed.",
      "Mitral valve",
    ],
    [
      "Pump into the aorta",
      "The ventricle contracts. Rising pressure closes the mitral valve and then opens the aortic valve.",
      "Aortic valve",
    ],
    [
      "Relax again",
      "Ventricular pressure falls. The aortic valve closes, preventing blood from flowing backward. The next beat begins when the mitral valve opens.",
      "Ventricle",
    ],
  ],
  fact: "The left ventricle pumps blood around the body. The right ventricle sends blood to the lungs.",
  detail:
    "The model isolates one ventricle and exaggerates how much its size changes. Real valves open and close as pressure differences change. Both valves are briefly closed before and after ejection. The stroke-volume slider changes the displayed ejected volume and the degree of contraction. This view omits the timing and physiology of the right side and atrial contraction.",
  quiz: [
    "Which valve prevents blood from returning from the aorta after ejection?",
    "The aortic valve",
    "The mitral valve",
    "The tricuspid valve",
  ],
  source: "https://www.nhlbi.nih.gov/health/heart/blood-flow",
  parameter: ["Stroke volume in model", 30, 100, 70, "mL"],
  points: () => [
    [144, 112],
    [220, 113],
    [183, 181],
  ],
  draw(t, p) {
    const fill = t < 1 / 3,
      eject = t >= 1 / 3 && t < 2 / 3;
    const q = fill ? t * 3 : eject ? 2 - t * 3 : 0;
    const s = 0.9 + (p / 625) * q;
    return (
      <>
        <path stroke="#a73754" strokeWidth="33" d={vesselIn} />
        <path stroke={red} strokeWidth="23" d={vesselIn} />
        <path stroke="#a73754" strokeWidth="36" d={vesselOut} />
        <path stroke={red} strokeWidth="25" d={vesselOut} />
        <path
          d="M133 114Q84 120 67 94Q51 58 87 59Q157 65 147 110Z"
          fill="#ffa5a1"
        />
        <g transform={`translate(183 112) scale(${s})`}>
          <path
            d="M-42 0Q-82 68-15 126Q17 144 57 74Q86 23 44 0Z"
            fill="#c74656"
          />
          <path d="M-32 8Q-54 65-10 107Q10 122 42 68Q63 26 36 8Z" fill={red} />
        </g>
        {[
          [144, 112, fill],
          [220, 113, eject],
        ].map(([x, y, open]) => (
          <g
            key={String(x)}
            transform={`translate(${x} ${y})`}
            stroke={ink}
            strokeWidth="6"
          >
            <path d={open ? "M-16 0l10 13m22-13-10 13" : "M-16 0l16 6 16-6"} />
          </g>
        ))}
        {range(4).map((i) => {
          const offset = (t * 7 + i / 4) % 1;
          if (fill)
            return (
              <circle
                key={i}
                cx={97 + 68 * offset}
                cy={76 + 90 * offset}
                fill={paper}
                r="5"
                stroke="none"
              />
            );
          if (eject)
            return (
              <circle
                key={i}
                cx={225 + 48 * Math.sin((offset * Math.PI) / 2)}
                cy={106 - 79 * offset}
                fill={paper}
                r="5"
                stroke="none"
              />
            );
          return null;
        })}
        <rect x="265" y="189" width="132" height="39" rx="19" fill={paper} />
        <text
          x="331"
          y="214"
          fontSize="17"
          fontWeight="bold"
          textAnchor="middle"
          fill={ink}
          stroke="none"
        >
          {p} mL per beat
        </text>
      </>
    );
  },
};
