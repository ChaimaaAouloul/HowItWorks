import { type Topic, blue, red, yellow, paper, ink, range } from "./types";
function focus(f: number) {
  const distance = (175 * f) / (175 - f);
  return { x: 215 + distance, y: 140 + distance * 0.4 };
}
export const camera: Topic = {
  id: "camera",
  title: "Cameras",
  category: "Technology",
  color: "#a6deff",
  summary:
    "A lens bends light from each point of an object to a matching point on a sensor, forming an upside-down image.",
  steps: [
    [
      "Collect light",
      "Follow two rays from the tip of the red arrow. One reaches the lens parallel to its axis. The second travels through the center.",
      "Object",
    ],
    [
      "Refract",
      "The parallel ray bends through the far focal point. In this thin-lens model the central ray continues straight.",
      "Lens",
    ],
    [
      "Focus",
      "The rays meet below the axis. The sensor moves to the sharp image plane as you change the focal length.",
      "Sensor",
    ],
  ],
  fact: "A camera projects an upside-down image on its sensor. The screen can show it upright by changing how the pixels are displayed.",
  detail:
    "For a thin converging lens, 1/f = 1/u + 1/v. Here the object is 175 mm away. The sensor sits at v = fu/(u − f), and magnification is −v/u. Only two rays from one point are shown. A real camera collects a cone of rays from many points.",
  quiz: [
    "Where must the sensor sit for a sharp image?",
    "Where rays from each point converge",
    "Always at the lens center",
    "Always at the object",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
  parameter: ["Focal length", 45, 80, 65, "mm"],
  points: (_, f) => [
    [40, 70],
    [215, 99],
    [focus(f).x, focus(f).y],
  ],
  draw(t, f) {
    const { x, y } = focus(f);
    return (
      <>
        <rect
          x="193"
          y="40"
          width="201"
          height="199"
          rx="22"
          fill="#8ea6d6"
          opacity=".55"
        />
        <path d="M12 140H401" strokeDasharray="7 7" strokeWidth="2" />
        <path d="M40 140V70m-12 13 12-13 12 13" stroke={red} strokeWidth="8" />
        <path d="M215 44Q175 140 215 236Q255 140 215 44Z" fill={paper} />
        <rect x={x} y="60" width="11" height="158" fill={ink} rx="4" />
        <path stroke={red} strokeWidth="6" d={`M${x} 140V${y}m-8-8 8 8 8-8`} />
        {range(2).map((i) => {
          const h = i ? 140 : 70;
          const travel = t * 2;
          const dx =
            travel < 1 ? 40 + travel * 175 : 215 + (travel - 1) * (x - 215);
          const dy =
            travel < 1 ? 70 + (h - 70) * travel : h + (travel - 1) * (y - h);
          return (
            <g key={i}>
              <path d={`M40 70L215 ${h}L${x} ${y}`} stroke={blue} />
              <circle cx={dx} cy={dy} r="6" fill={yellow} />
            </g>
          );
        })}
        <circle cx={215 + f} cy="140" r="4" fill={ink} />
        <text
          x={215 + f}
          y="164"
          textAnchor="middle"
          fontSize="13"
          fill={ink}
          stroke="none"
        >
          F
        </text>
      </>
    );
  },
};
