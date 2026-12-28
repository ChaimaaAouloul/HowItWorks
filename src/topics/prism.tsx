import { type Topic, ink, paper, range } from "./types";

const degree = Math.PI / 180;
const entry = 116;
const beamY = 91;
const apex = 56;
const screen = 384;
const spectrum = [
  [1.662, "#e13b2d"],
  [1.665, "#ff8c20"],
  [1.667, "#dea900"],
  [1.674, "#168a54"],
  [1.684, "#3367df"],
  [1.698, "#742bcc"],
] as const;
const deflection = (n: number, wedge: number) =>
  Math.asin(n * Math.sin(wedge * degree)) - wedge * degree;
const exitX = (wedge: number) =>
  entry + 12 + (beamY - apex) * Math.tan(wedge * degree);

export const prism: Topic = {
  id: "prism",
  title: "Light through a prism",
  category: "Physics",
  color: "#dce3fb",
  summary:
    "A glass prism spreads white light into colors. Follow six rays through the glass and see why violet bends more than red.",
  steps: [
    [
      "Enter squarely",
      "The light strikes the first face at a right angle, so it changes speed as it enters without turning. The colors still overlap.",
      "Entry face",
    ],
    [
      "Bend at the far face",
      "The slanted exit face makes the light hit it at an angle. Different colors bend by different amounts as they pass back into air.",
      "Exit face",
    ],
    [
      "Read the spectrum",
      "Violet light has a higher refractive index in this glass than red light does. It bends farther down, so the colors reach different spots.",
      "Screen",
    ],
  ],
  fact: "A spectroscope uses the same separation of wavelengths to show which colors a light source emits.",
  detail:
    "The indices come from OpenStax’s table for flint glass. At the second face, Snell’s law gives an outgoing angle of arcsin(n sin A) relative to the normal, where A is the wedge angle. Subtract A to get the turn from the original direction. The model follows six representative wavelengths and omits reflected light. At zero wedge the faces are parallel and the beam stays on its original path.",
  quiz: [
    "Which ray turns farther at the slanted face in this glass?",
    "Violet",
    "Red",
    "Both turn by the same angle",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/25-5-dispersion-the-rainbow-and-prisms",
  parameter: ["Wedge angle", 0, 32, 27, "°"],
  describeReading: (_, wedge) =>
    `Red turns ${(deflection(spectrum[0][0], wedge) / degree).toFixed(1)} degrees and violet turns ${(deflection(spectrum[5][0], wedge) / degree).toFixed(1)} degrees.`,
  labelPositions: [
    [108, 23],
    [235, 23],
    [348, 23],
  ],
  points: (_, wedge) => [
    [entry, beamY],
    [exitX(wedge), beamY],
    [
      screen,
      beamY + (screen - exitX(wedge)) * Math.tan(deflection(1.674, wedge)),
    ],
  ],
  draw(t, wedge) {
    const exit = exitX(wedge);
    const redAngle = deflection(spectrum[0][0], wedge);
    const violetAngle = deflection(spectrum[5][0], wedge);
    return (
      <>
        <path
          d={`M${entry} ${apex}H${entry + 12} L${entry + 12 + 146 * Math.tan(wedge * degree)} 202H${entry}Z`}
          fill="#b2dff8"
        />
        <path d={`M${screen} 62V242`} strokeWidth="8" stroke="#a7a9be" />
        <path d={`M24 ${beamY}H${exit}`} stroke="#77778b" strokeWidth="7" />
        <path d={`M24 ${beamY}H${exit}`} stroke={paper} strokeWidth="4" />
        {spectrum.map(([n, color]) => {
          const gradient = Math.tan(deflection(n, wedge));
          return (
            <path
              key={n}
              d={`M${exit} ${beamY}L${screen} ${beamY + (screen - exit) * gradient}`}
              stroke={wedge === 0 ? paper : color}
              strokeWidth="2.5"
            />
          );
        })}
        {range(4).map((i) => {
          const x = 24 + (screen - 24) * ((t + i / 4) % 1);
          return x <= exit || wedge === 0 ? (
            <circle
              key={i}
              cx={x}
              cy={beamY}
              r="4"
              fill={paper}
              strokeWidth="1"
            />
          ) : (
            spectrum.map(([n, color]) => (
              <circle
                key={`${i}-${n}`}
                cx={x}
                cy={beamY + (x - exit) * Math.tan(deflection(n, wedge))}
                r="2.7"
                fill={color}
                stroke="none"
              />
            ))
          );
        })}
        <circle cx="24" cy={beamY} r="9" fill={paper} />
        <g
          fill={ink}
          stroke="none"
          fontSize="17"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="96" y="260">
            Red · {(redAngle / degree).toFixed(1)}°
          </text>
          <text x="300" y="260">
            Violet · {(violetAngle / degree).toFixed(1)}°
          </text>
        </g>
      </>
    );
  },
};
