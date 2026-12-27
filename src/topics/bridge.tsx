import { type Topic, blue, red, ink, yellow, paper, range } from "./types";

const left = 57;
const right = 363;
const axle = (t: number) => left + (right - left) * t;

function reaction(x: number, force: number) {
  const length = force * 0.6;
  return (
    <g transform={`translate(${x} 172)`}>
      <path d="M-23 26L0 0L23 26Z" fill={paper} />
      <path d="M-27 32H27" />
      {length > 0 && (
        <path
          d={`M0 0v${-length}m-6 6l6-6l6 6`}
          stroke={blue}
          strokeWidth="5"
        />
      )}
      <text
        y="57"
        textAnchor="middle"
        fontSize="16"
        fill={ink}
        stroke="none"
        fontWeight="bold"
      >
        {force.toFixed(1)} kN
      </text>
    </g>
  );
}

export const bridge: Topic = {
  id: "bridge",
  title: "Beam bridges",
  category: "Infrastructure",
  color: "#b0e3ff",
  summary:
    "As a truck crosses a bridge, the supports share its weight. Watch the blue arrows to see how much each end pushes upward.",
  steps: [
    [
      "Enter the span",
      "The red arrow shows the truck’s weight. Near the left end, the left support carries most of the added load.",
      "Left support",
    ],
    [
      "Balance halfway",
      "At the center, the load is equally far from each support. Each support carries half of it. Change the truck mass and compare the readings.",
      "Truck load",
    ],
    [
      "Reach the far side",
      "The farther the truck travels, the more of its weight transfers to the right support. The two upward forces still add up to the truck’s weight.",
      "Right support",
    ],
  ],
  fact: "A plank laid across a narrow stream is a beam bridge. Stand near one bank and that end takes more of your weight.",
  detail:
    "For a slowly moving point load W at distance x along a simply supported span L, torque balance gives RᵣL = Wx. Vertical force balance gives Rₗ = W − Rᵣ. The model treats each tonne as 9.81 kN of weight and shows only the additional support forces from the truck. It ignores deck weight, vibration and axle spacing.",
  quiz: [
    "What share of the added load reaches the right support when the truck is one quarter of the way across?",
    "One quarter",
    "One half",
    "Three quarters",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium",
  parameter: ["Truck mass", 1, 10, 6, "t"],
  points: (t) => [
    [left, 176],
    [axle(t), 132],
    [right, 176],
  ],
  draw(t, mass) {
    const weight = 9.81 * mass;
    return (
      <>
        <path
          d="M108 216Q142 208 176 216T244 216T312 216M134 229Q172 221 210 229T286 229"
          stroke={blue}
          strokeWidth="4"
        />
        <rect x="23" y="153" width="374" height="19" rx="3" fill={ink} />
        {range(14).map((i) => (
          <path key={i} d={`M${34 + 26 * i} 163h12`} stroke={paper} />
        ))}
        <g transform={`translate(${axle(t)} 0)`}>
          <rect x="-39" y="108" width="50" height="33" rx="3" fill={yellow} />
          <path d="M11 141V116H28L39 131V141Z" fill={paper} />
          <path d="M17 122H27L33 130H17Z" fill={blue} strokeWidth="2" />
          {[-24, 23].map((x) => (
            <circle key={x} cx={x} cy="144" r="8" fill={ink} />
          ))}
          <path
            d={`M0 104v${-weight * 0.6}M-6 98L0 104L6 98`}
            stroke={red}
            strokeWidth="5"
          />
        </g>
        {reaction(left, weight * (1 - t))}
        {reaction(right, weight * t)}
      </>
    );
  },
};
