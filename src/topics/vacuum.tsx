import { type Topic, range, paper, ink, yellow, blue, red } from "./types";

const intake = "M13 159H90Q111 159 121 139L148 117";

const particles = range(8);

export const vacuum: Topic = {
  id: "vacuum",
  title: "Vacuum cleaners",
  category: "Everyday objects",
  color: "#d9c6f2",
  summary:
    "Air carries dust into the cleaner. Follow it through a porous bag and a spinning fan, then see what happens when the bag resists the flow.",
  steps: [
    [
      "Draw in dusty air",
      "The fan takes air out of the case, lowering the pressure inside. Higher outside pressure pushes air into the nozzle, carrying loose dust with it.",
      "Intake",
    ],
    [
      "Catch the dust",
      "Air passes through pores in the bag. The larger dust particles get left behind, so the air can continue toward the fan.",
      "Filter bag",
    ],
    [
      "Send air back out",
      "The fan pushes filtered air out of the case. Raise the bag resistance and see the airflow slow, even though the fan is still spinning.",
      "Fan",
    ],
  ],
  fact: "A vacuum bag needs to pass air as well as catch dirt. An airtight bag would quickly block airflow through the cleaner.",
  detail:
    "This model treats the fan as producing a fixed pressure difference. It represents the bag as a linear flow resistance, giving a relative flow of one divided by the resistance setting. At three times the baseline resistance, it shows about one third of the baseline airflow. Real vacuums have nonlinear fan and filter curves. The streamlines and dust size are schematic.",
  quiz: [
    "What does the bag have to let through?",
    "Air",
    "Large dust particles",
    "All the air and dust",
  ],
  source: "https://www.physics.hku.hk/~phys1055/lectures/chap03.html",
  parameter: ["Bag resistance", 1, 6, 2, "×"],
  points: () => [
    [71, 158],
    [209, 143],
    [307, 115],
  ],
  draw(t, resistance) {
    const flow = 1 / resistance;
    return (
      <>
        <path
          d="M13 159H90Q111 159 121 139L148 117M281 115H395"
          strokeWidth="26"
        />
        <path
          d="M13 159H90Q111 159 121 139L148 117M281 115H395"
          stroke={paper}
          strokeWidth="20"
        />
        <rect x="122" y="50" width="242" height="145" rx="30" fill={paper} />
        <circle cx="170" cy="200" r="17" fill={ink} />
        <circle cx="319" cy="200" r="17" fill={ink} />
        <path d="M122 154L163 110" stroke={paper} strokeWidth="19" />
        <path
          d="M132 151L153 128Q168 77 224 72Q264 77 260 126Q261 164 205 167Q178 171 154 144Z"
          fill={yellow}
          fillOpacity=".48"
          strokeDasharray="3 5"
        />
        <path
          d={intake + "L212 117Q246 117 265 115H395"}
          stroke={blue}
          strokeWidth="5"
          strokeDasharray="8 16"
          strokeDashoffset={-240 * t * flow}
        />
        {particles.slice(0, resistance + 2).map((i) => (
          <circle
            key={i}
            cx={174 + (i % 4) * 16}
            cy={134 + Math.floor(i / 4) * 14}
            r="4"
            fill={red}
            strokeWidth="1"
          />
        ))}
        {range(3).map((i) => {
          const x = 18 + ((i * 42 + 144 * t * flow) % 126);
          const y = 159 - Math.max(0, x - 101) * 0.83;
          return (
            <circle key={i} cx={x} cy={y} r="4" fill={red} strokeWidth="1" />
          );
        })}
        <g transform={`translate(307 115) rotate(${1080 * t})`}>
          {range(5).map((i) => (
            <path
              key={i}
              transform={`rotate(${72 * i})`}
              d="M3 3Q-8 -4 -8 -24Q4 -29 11 -21Q17 -11 3 3Z"
              fill={blue}
              strokeWidth="2"
            />
          ))}
          <circle r="6" fill={yellow} />
        </g>
        <text
          x="210"
          y="258"
          textAnchor="middle"
          fontSize="17"
          fontWeight="bold"
          stroke="none"
          fill={ink}
        >
          Airflow · {Math.round(100 * flow)}% of baseline
        </text>
      </>
    );
  },
};
