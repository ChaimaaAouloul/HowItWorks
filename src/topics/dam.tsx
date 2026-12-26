import { type Topic, range, paper, blue, yellow, red } from "./types";
export const dam: Topic = {
  id: "dam",
  title: "Hydroelectric dams",
  category: "Infrastructure",
  color: "#a6deff",
  summary:
    "Water flowing downhill spins a turbine. A generator turns that rotation into electrical energy.",
  steps: [
    [
      "Store water",
      "A dam holds back a reservoir. The difference in water levels gives each kilogram of water energy to release.",
      "Reservoir",
    ],
    [
      "Guide the flow",
      "Water travels down a pipe called a penstock. Its flow turns blades on the turbine before returning to the river.",
      "Turbine",
    ],
    [
      "Generate power",
      "The turbine turns a shaft inside a generator. A changing magnetic field induces voltage in coils of wire.",
      "Generator",
    ],
  ],
  fact: "Pumped storage plants can use spare electricity to pump water uphill, then recover some of that energy later.",
  detail:
    "Available hydraulic power is ρgQH. Here water density is 1,000 kg/m³, g is 9.81 m/s², head is 20 m and overall efficiency is 90%. Each extra cubic meter per second adds about 177 kW. The turbine animation illustrates flow, while many grid-connected generators hold a fixed speed.",
  quiz: [
    "At fixed head and efficiency, what happens if water flow doubles?",
    "Power doubles",
    "Power halves",
    "Power stays constant",
  ],
  source: "https://www.energy.gov/cmei/water/how-hydropower-works",
  parameter: ["Flow rate", 0, 10, 5, "m³/s"],
  points: () => [
    [70, 110],
    [253, 214],
    [253, 110],
  ],
  draw(t, p) {
    return (
      <>
        <circle cx="65" cy="44" r="24" fill={yellow} />
        <path
          fill="#79bb80"
          d="M-10 108L71 61 133 117 240 126 360 92 430 124V290H-10Z"
        />
        <path fill={blue} d="M-5 87H144L208 237H282L425 225V290H-5Z" />
        <path fill="#abaabe" d="M119 52H157Q167 214 236 228V282H119Z" />
        <path strokeWidth="28" d="M86 133H130L229 214H310" />
        <path stroke={blue} strokeWidth="22" d="M86 133H130L229 214H310" />
        <path
          stroke={paper}
          strokeDasharray="10 13"
          strokeDashoffset={-t * p * 46}
          d="M86 133H130L229 214H310"
        />
        <rect x="246" y="123" width="14" height="91" fill={paper} />
        <rect x="208" y="84" width="90" height="59" rx="11" fill={red} />
        <path d="M254 90L238 116H254L250 134 269 108H254Z" fill={yellow} />
        <circle cx="253" cy="214" r="34" fill={paper} />
        <g transform={`translate(253 214) rotate(${360 * p * t})`}>
          {range(6).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 60})`}
              fill={blue}
              d="M0 0Q-9-24 9-28L6-8Z"
            />
          ))}
          <circle r="6" fill={yellow} />
        </g>
        <text
          x="302"
          y="60"
          fontWeight="bold"
          textAnchor="middle"
          stroke="none"
          fill="#16161b"
          fontSize="20"
        >
          {(9.81 * 20 * 0.9 * p).toFixed(0)} kW
        </text>
      </>
    );
  },
};
