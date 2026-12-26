import { type Topic, range, paper, red, yellow } from "./types";
export const glass: Topic = {
  id: "glass",
  title: "Float glass",
  category: "Manufacturing",
  color: "#ffcaac",
  summary:
    "Molten glass floats on a smooth pool of liquid tin. It spreads into a flat ribbon that becomes window glass.",
  steps: [
    [
      "Melt the batch",
      "A furnace melts sand and other ingredients, including recycled glass, into a flowing liquid.",
      "Furnace",
    ],
    [
      "Float a ribbon",
      "Glass floats on denser molten tin. Gravity and surface tension help the surfaces become smooth and flat.",
      "Tin bath",
    ],
    [
      "Cool evenly",
      "Rollers carry the ribbon through a long cooling oven. Gradual cooling reduces stress before the glass is cut.",
      "Cooling oven",
    ],
  ],
  fact: "Flat window glass can leave a float line with smooth faces without needing to be ground and polished.",
  detail:
    "Follow the white marker through a simplified production line. For a fixed volume of glass per second and a constant width, doubling ribbon speed halves thickness. Real plants also use edge rollers and carefully controlled temperatures.",
  quiz: [
    "Why does molten glass float on the tin?",
    "It is less dense than molten tin",
    "It has already frozen",
    "The tin is a gas",
  ],
  source:
    "https://www.pilkington.com/en/gbl/knowledge-hub-selection/architectural-and-technical-glass-knowledge-hub/learn-about-glass-technology/the-float-process/the-float-process-step-by-step",
  parameter: ["Relative pull speed", 1, 4, 2, "×"],
  points: () => [
    [72, 118],
    [191, 193],
    [327, 129],
  ],
  draw(t, p) {
    const thickness = 28 / p;
    const x = 51 + 346 * ((t * p) % 1);
    return (
      <>
        <path d="M20 209V70H110V210Z" fill="#995666" />
        <rect x="34" y="84" width="62" height="107" rx="12" fill={red} />
        {range(3).map((i) => (
          <path
            key={i}
            fill={yellow}
            transform={`translate(${46 + i * 19} 145) scale(1 ${1 + 0.15 * Math.sin(t * 40 + i)})`}
            d="M0 0Q-14-8-4-27Q4-20 3-40Q20-9 0 0Z"
          />
        ))}
        <path d="M111 170H248V211H111Z" fill="#acaec5" />
        <path d="M265 151V99H383V151" fill={paper} />
        <path d="M281 121H365M281 135H365" stroke={red} />
        {range(5).map((i) => (
          <g
            key={i}
            transform={`translate(${267 + i * 30} 183) rotate(${(((t * p * 346) / 12) * 180) / Math.PI})`}
          >
            <circle r="12" fill={paper} />
            <path d="M-8 0H8" />
          </g>
        ))}
        <path
          d={`M36 145H104L128 ${170 - thickness}H403V170H110L36 180Z`}
          fill="#65d7de"
        />
        <path
          stroke={yellow}
          strokeWidth={thickness * 0.68}
          d={`M54 ${170 - thickness * 0.5}H178`}
        />
        <circle cx={x} cy={170 - thickness / 2} r="5" fill={paper} />
      </>
    );
  },
};
