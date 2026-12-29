import { type Topic, blue, ink, paper, range, red } from "./types";

const earthRadiusKm = 6371;
const earthMu = 398600.44;
const centerX = 210;
const centerY = 125;

function circularOrbit(earthRadii: number) {
  const radiusKm = earthRadii * earthRadiusKm;
  const speed = Math.sqrt(earthMu / radiusKm);
  return { speed, hours: (2 * Math.PI * radiusKm) / (speed * 3600) };
}

const simulationHours = circularOrbit(3).hours;

function position(t: number, radius: number) {
  const { hours } = circularOrbit(radius);
  const angle = (2 * Math.PI * simulationHours * t) / hours;
  const distance = 22 * radius;
  return {
    angle,
    x: centerX + distance * Math.cos(angle),
    y: centerY + distance * Math.sin(angle),
  };
}

export const orbit: Topic = {
  id: "orbit",
  title: "Orbits",
  category: "Space",
  color: "#c8baff",
  summary:
    "A satellite moves sideways while gravity bends its path toward Earth. It keeps falling around the planet.",
  steps: [
    [
      "Sideways motion",
      "The black arrow points along the direction of travel. Without gravity the satellite would continue straight.",
      "Velocity",
    ],
    [
      "Gravity",
      "The red arrow always points toward Earth. Gravity changes the satellite’s direction continuously.",
      "Earth",
    ],
    [
      "Compare orbital periods",
      "Move the satellite farther out. It follows a longer path and moves more slowly, so one orbit takes more time. At the largest radius it covers only part of a lap during this animation.",
      "Satellite",
    ],
  ],
  fact: "Astronauts float inside the space station because both the crew and the station are in free fall.",
  detail:
    "In a circular orbit, gravity supplies the inward acceleration: GM/r² = v²/r. Circular speed decreases as 1/√r and period increases as r to the power 3/2. Each animation shows the same elapsed time, about 7.3 hours, regardless of the radius. Radius is measured from Earth's center. The drawing exaggerates satellite size and uses arrows to show directions. Drag, the Moon and Earth's nonspherical shape are omitted.",
  quiz: [
    "What happens to the period of a larger circular orbit around Earth?",
    "It increases",
    "It decreases",
    "It stays the same",
  ],
  source: "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-1/",
  parameter: ["Orbital radius", 2, 4, 3, "Earth radii"],
  labelPositions: [
    [109, 26],
    [109, 26],
    [310, 26],
  ],
  points(t, radius) {
    const { angle, x, y } = position(t, radius);
    return [
      [x - 34 * Math.sin(angle), y + 34 * Math.cos(angle)],
      [centerX, centerY],
      [x, y],
    ];
  },
  describeReading(t, radius) {
    const { speed, hours } = circularOrbit(radius);
    return `Orbital speed ${speed.toFixed(2)} kilometers per second. Period ${hours.toFixed(2)} hours. Elapsed ${(t * simulationHours).toFixed(2)} hours.`;
  },
  draw(t, radius) {
    const { speed, hours } = circularOrbit(radius);
    const { angle, x, y } = position(t, radius);
    return (
      <>
        {range(27).map((index) => (
          <circle
            key={index}
            cx={10 + ((index * 73) % 400)}
            cy={17 + ((index * 47) % 199)}
            r={1 + (index % 2)}
            stroke="none"
            fill={paper}
          />
        ))}
        <circle
          cx={centerX}
          cy={centerY}
          r={22 * radius}
          strokeDasharray="5 6"
          strokeWidth="1.8"
        />
        <g transform={`translate(${centerX} ${centerY})`}>
          <circle r="18" fill={blue} />
          <path
            d="M-16-6l8-8 10 3-2 5-7 4 3 7-6 7-5-9Z M8-12l6 4 1 9-8 4-5-5 6-4Z"
            fill="#8ddaa1"
            strokeWidth="1"
          />
        </g>
        <g
          transform={`translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})`}
        >
          <rect
            x="-5"
            y="-15"
            width="10"
            height="30"
            rx="2"
            fill={blue}
            strokeWidth="1.6"
          />
          <rect
            x="-8"
            y="-6"
            width="16"
            height="12"
            rx="2"
            fill={paper}
            strokeWidth="1.6"
          />
          <path d="M0 19v15m-4-6 4 6 4-6" strokeWidth="2.6" />
          <path d="M-12 0H-24m5-4-5 4 5 4" stroke={red} strokeWidth="3" />
        </g>
        <g fill={ink} stroke="none" textAnchor="middle">
          <text x={centerX} y="248" fontSize="16" fontWeight="bold">
            {speed.toFixed(2)} km/s · {hours.toFixed(2)} h per lap
          </text>
          <text x={centerX} y="268" fontSize="14">
            Elapsed {(t * simulationHours).toFixed(2)} h
          </text>
        </g>
      </>
    );
  },
};
