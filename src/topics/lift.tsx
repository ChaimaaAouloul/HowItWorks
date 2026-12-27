import { type Topic, blue, ink, paper, red, yellow } from "./types";

function stroke(time: number, ratio: number) {
  const fraction = (1 - Math.cos(Math.PI * time)) / 2;
  return { input: 127 + 60 * fraction, output: 184 - (60 * fraction) / ratio };
}

export const lift: Topic = {
  id: "lift",
  title: "Hydraulic lifts",
  category: "Machines",
  color: "#a2d8ff",
  summary:
    "Push a small piston down and a larger one can lift a heavier load. The trick is how far each piston travels.",
  steps: [
    [
      "Push down",
      "A 100 newton push on the small piston raises the pressure of the liquid underneath it.",
      "Input piston",
    ],
    [
      "Move the liquid",
      "The pressure increase reaches both pistons. As the small piston moves down, it displaces liquid into the other cylinder.",
      "Hydraulic fluid",
    ],
    [
      "Lift a load",
      "The same pressure increase acts on a larger area. Try doubling the area ratio. The lifting force doubles and the distance moved halves.",
      "Output piston",
    ],
  ],
  fact: "Car repair shops use hydraulic lifts. The lifting platform can move slowly even while a pump moves fluid rapidly.",
  detail:
    "Pascal’s principle gives ΔP = F₁/A₁ = F₂/A₂. Incompressible liquid conserves volume, so A₁d₁ = A₂d₂. This ideal slow stroke ignores friction, piston weight and hydrostatic head. The circular piston diameters scale with the square root of area. Readouts show forces and total travel for one 10 cm input stroke. Playback resets after each stroke.",
  quiz: [
    "With four times the piston area, how far does the output move for 10 cm of input travel?",
    "2.5 cm",
    "10 cm",
    "40 cm",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics",
  parameter: ["Output to input area", 1, 9, 4, "×"],
  points(t, p) {
    const { input, output } = stroke(t, p);
    return [
      [85, input],
      [207, 210],
      [332, output],
    ];
  },
  draw(t, p) {
    const { input, output } = stroke(t, p);
    const radius = 18 * Math.sqrt(p);
    return (
      <>
        <path
          fill={blue}
          d={`M67 ${input}H103V198H${332 - radius}V${output}h${2 * radius}V222H67Z`}
        />
        <path
          d={`M67 118V222H${332 + radius}V115 M103 118V198H${332 - radius}V115`}
        />
        <g transform={`translate(85 ${input})`}>
          <rect x="-6" y="-76" width="12" height="76" fill={paper} />
          <rect x="-18" y="-6" width="36" height="12" rx="3" fill={yellow} />
          <path
            d="M-22 -76H22 M0 -104V-83 M-8 -91L0 -83L8 -91"
            strokeWidth="5"
          />
        </g>
        <g transform={`translate(332 ${output})`}>
          <rect x="-6" y="-84" width="12" height="84" fill={paper} />
          <rect
            x={-radius}
            y="-6"
            width={2 * radius}
            height="12"
            rx="3"
            fill={yellow}
          />
          <rect x="-59" y="-89" width="118" height="10" fill={ink} rx="3" />
          <rect x="-36" y="-117" width="72" height="28" rx="5" fill={red} />
        </g>
        <g
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontWeight="bold"
          fontSize="16"
        >
          <text x="208" y="89">
            100 N → {100 * p} N
          </text>
          <text x="208" y="115">
            10 → {Number((10 / p).toFixed(2))} cm
          </text>
        </g>
      </>
    );
  },
};
