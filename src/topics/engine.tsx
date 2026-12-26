import { type Topic, blue, red, yellow, paper, ink, range } from "./types";

// Solve the slider-crank triangle with the crank center directly below the piston pin.
function crank(t: number, r: number) {
  const angle = t * 4 * Math.PI;
  const dx = r * Math.sin(angle);
  const y = 211 - r * Math.cos(angle);
  return { x: 210 + dx, y, piston: y - Math.sqrt(88 ** 2 - dx ** 2) };
}
export const engine: Topic = {
  id: "engine",
  title: "Car engines",
  category: "Machines",
  color: "#ffc38d",
  summary:
    "Watch a four-stroke gasoline engine turn the push of expanding gas into two revolutions of a crankshaft per cycle.",
  steps: [
    [
      "Intake",
      "The inlet valve opens. As the piston moves down, air and fuel enter the cylinder.",
      "Inlet valve",
    ],
    [
      "Compression",
      "Both valves close and the piston rises. It squeezes the mixture into a smaller space.",
      "Piston",
    ],
    [
      "Power",
      "A spark ignites the compressed mixture. Expanding hot gas drives the piston down and turns the crank.",
      "Crank pin",
    ],
    [
      "Exhaust",
      "The exhaust valve opens. The rising piston pushes burned gases out, ready for another cycle.",
      "Exhaust valve",
    ],
  ],
  fact: "A four-stroke engine turning at 3,000 rpm completes 1,500 power strokes per minute in each firing cylinder.",
  detail:
    "The model uses a rigid connecting rod and a fixed crank speed. The stroke is twice the crank radius. Change the radius to see both ends of the piston’s travel move. Valve timing is idealized. In real engines ignition often starts before the piston reaches the top and valve opening periods can overlap.",
  quiz: [
    "How many complete crankshaft turns make one four-stroke cycle?",
    "Two",
    "Four",
    "One",
  ],
  source:
    "https://www.energy.gov/cmei/vehicles/articles/internal-combustion-engine-basics",
  parameter: ["Crank radius", 18, 40, 34, "mm"],
  points: (t, r) => {
    const { x, y, piston } = crank(t, r);
    return [
      [177, 59],
      [210, piston],
      [x, y],
      [243, 59],
    ];
  },
  draw(t, r) {
    const { x, y, piston } = crank(t, r);
    const phase = Math.floor(t * 4);
    const lift = 12 * Math.sin((t * 4 * Math.PI) % Math.PI);
    return (
      <>
        <path fill="#87859b" d="M133 31H287V190H267V53H153V190H133Z" />
        <path d="M153 53H267V190H153Z" fill={paper} />
        <rect
          x="154"
          y="53"
          width="112"
          height={piston - 65}
          stroke="none"
          fill={[blue, "#8873ff", red, "#89869a"][phase]}
          opacity={phase === 1 ? 0.45 + 0.5 * (4 * t - 1) : 0.78}
        />
        {[-1, 1].map((side) => {
          const open = side === -1 ? phase === 0 : phase === 3;
          const cx = 210 + side * 33;
          return (
            <g key={side}>
              <path
                stroke={ink}
                strokeWidth="19"
                d={`M${cx} 48h${side * 95}`}
              />
              <path
                stroke={side === -1 ? blue : "#858593"}
                strokeWidth="13"
                d={`M${cx} 48h${side * 95}`}
              />
              {open && (
                <path
                  stroke={paper}
                  strokeDasharray="6 11"
                  strokeDashoffset={side * t * 204}
                  d={`M${cx} 48h${side * 95}`}
                />
              )}
              <g transform={`translate(${cx} ${open ? lift : 0})`}>
                <rect x="-3" y="10" width="6" height="44" fill={paper} />
                <rect
                  x="-13"
                  y="51"
                  width="26"
                  height="6"
                  rx="3"
                  fill="#51516a"
                />
              </g>
            </g>
          );
        })}
        <rect x="201" y="20" width="18" height="35" rx="5" fill={paper} />
        {t >= 0.5 && t < 0.57 && (
          <path
            fill={yellow}
            d="M210 51L218 61 231 56 224 66 233 71 212 69 206 80 201 66 188 58 207 59Z"
          />
        )}
        <circle cx="210" cy="211" r="54" fill="#77788d" />
        <circle cx="210" cy="211" r={r} strokeDasharray="5 5" />
        <path strokeWidth="23" d={`M210 211L${x} ${y}`} />
        <path stroke={yellow} strokeWidth="17" d={`M210 211L${x} ${y}`} />
        <circle cx="210" cy="211" r="7" fill={paper} />
        <path strokeWidth="16" d={`M210 ${piston}L${x} ${y}`} />
        <path stroke={paper} strokeWidth="10" d={`M210 ${piston}L${x} ${y}`} />
        <rect
          x="154"
          y={piston - 12}
          width="112"
          height="26"
          rx="4"
          fill="#a4a8c6"
        />
        {range(2).map((i) => (
          <path key={i} d={`M155 ${piston - 7 + i * 5}h110`} strokeWidth="2" />
        ))}
        <circle cx={x} cy={y} r="8" fill={red} />
        <circle cx="210" cy={piston + 4} r="6" fill={yellow} />
        <text
          x="342"
          y="128"
          fontSize="15"
          fill={ink}
          stroke="none"
          textAnchor="middle"
        >
          {2 * r} mm
        </text>
        <path d={`M291 ${123 - r}h14m-7 0v${2 * r}m-7 0h14`} />
      </>
    );
  },
};
