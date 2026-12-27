import { type Topic, blue, ink, paper, red, yellow } from "./types";

const extension = (t: number, stroke: number) =>
  2.5 * stroke * Math.sin(Math.PI * t) ** 2;

function checkValve(y: number, open: boolean) {
  return (
    <g transform={`translate(90 ${y})`}>
      <path d="M-23 0H-12L-7 8H-23ZM23 0H12L7 8H23Z" fill={paper} />
      <circle cy={open ? -28 : -9} r="14" fill={open ? yellow : red} />
    </g>
  );
}

export const pump: Topic = {
  id: "pump",
  title: "Piston pumps",
  category: "Machines",
  color: "#bce8de",
  summary:
    "Push and pull a piston to move water one way. Two valves take turns opening, so each return trip draws in fresh water.",
  steps: [
    [
      "Draw water in",
      "As the piston moves right, the chamber grows. Pressure inside drops below the supply pressure, which pushes the lower ball up and water in.",
      "Inlet valve",
    ],
    [
      "Change direction",
      "At the end of the stroke the chamber holds the most water. As the piston reverses, the inlet ball seats and blocks the way back.",
      "Piston",
    ],
    [
      "Deliver water",
      "Moving left raises the pressure. Once it exceeds the pressure in the outlet pipe, water lifts the upper ball and flows out.",
      "Outlet valve",
    ],
  ],
  stepTimes: [0.25, 0.5, 0.75],
  fact: "A single-acting pump delivers water on only one stroke of each cycle. A double-acting pump uses both sides of its piston to deliver on both strokes.",
  detail:
    "This cutaway models a primed single-acting water pump with ideal check valves. The circular piston is 40 mm across. Each cycle displaces its area times the stroke length, so a 50 mm stroke moves π × 20² × 50 cubic millimeters, or about 62.8 mL. Real delivery can be lower because of leakage and incomplete filling. The ball motion and pressure changes are simplified.",
  quiz: [
    "What keeps water from returning to the supply on the delivery stroke?",
    "The inlet valve closes",
    "The outlet valve closes",
    "The piston stops halfway",
  ],
  source:
    "https://www.pumpsandsystems.com/article/positive-displacement-pumps-part-one-reciprocating-pumps/",
  parameter: ["Stroke length", 10, 60, 50, "mm"],
  points: (t, stroke) => [
    [90, t > 0 && t < 0.5 ? 182 : 201],
    [146 + extension(t, stroke), 140],
    [90, t > 0.5 && t < 1 ? 62 : 81],
  ],
  draw(t, stroke) {
    const travel = extension(t, stroke);
    const piston = 136 + travel;
    const drawing = t > 0 && t < 0.5;
    const delivering = t > 0.5 && t < 1;
    const volume = (Math.PI * 20 ** 2 * stroke) / 1000;
    return (
      <>
        <path d="M67 20V260H113V190H324V90H113V20Z" fill={paper} />
        <path
          d={`M68 20V260H112V189H${piston}V91H112V20Z`}
          fill={blue}
          stroke="none"
        />
        <path d={`M${piston} 130H400V150H${piston}Z`} fill={paper} />
        <rect x={piston} y="90" width="21" height="100" fill={yellow} rx="4" />
        <path
          d={`M${piston + 7} 92V188M${piston + 14} 92V188`}
          strokeWidth="2"
        />
        {(drawing || delivering) && (
          <path
            d={
              drawing
                ? `M90 258V158Q90 140 108 140H${piston - 6}`
                : `M${piston - 6} 140H108Q90 140 90 122V20`
            }
            stroke={paper}
            strokeWidth="5"
            strokeDasharray="5 14"
            strokeDashoffset={drawing ? -travel : 2 * travel}
          />
        )}
        {checkValve(90, delivering)}
        {checkValve(210, drawing)}
        <g fill={ink} stroke="none" fontWeight="bold" fontSize="16">
          <text x="16" y="78">
            Out
          </text>
          <text x="24" y="253">
            In
          </text>
          <text x="153" y="219">
            {volume.toFixed(1)} mL per cycle
          </text>
        </g>
        <path d="M35 118V89M28 97L35 89L42 97M35 232V203M28 211L35 203L42 211" />
      </>
    );
  },
};
