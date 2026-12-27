import { type Topic, red, ink, paper, yellow } from "./types";

export const circuit: Topic = {
  id: "circuit",
  title: "Electric circuits",
  category: "Physics",
  color: "#f9cf9d",
  summary:
    "A voltage source can drive an electric current around a closed loop. A resistor limits the current and turns electrical energy into heat.",
  steps: [
    [
      "Set the voltage",
      "Move the slider. The source supplies energy to charges. At zero volts there’s no sustained flow in this circuit.",
      "Voltage source",
    ],
    [
      "Follow the current",
      "The moving dashes show conventional current from the positive terminal through the resistor and back to the negative terminal.",
      "Return wire",
    ],
    [
      "Measure the heating",
      "Double the voltage from 3 to 6 volts. Current doubles, but the resistor releases four times as much heat per second.",
      "12 Ω resistor",
    ],
  ],
  fact: "A toaster’s heating wire releases heat when electric current passes through it. The wire’s resistance can change as it heats up.",
  detail:
    "This ideal direct-current circuit uses a constant resistance of 12 Ω and negligible wire resistance. Ohm’s law gives current I = V/R. Power P = VI = V²/R. Dash speed scales with current and the orange glow indicates power. Electrons in metal drift opposite the conventional current direction.",
  quiz: [
    "What current flows through 12 Ω at 6 volts?",
    "0.5 amperes",
    "2 amperes",
    "6 amperes",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law",
  parameter: ["Supply voltage", 0, 12, 6, "V"],
  points: () => [
    [75, 132],
    [310, 207],
    [345, 140],
  ],
  draw(t, voltage) {
    const current = voltage / 12;
    const power = current * voltage;
    const path = "M75 124V72H345V208H75V156";
    return (
      <>
        <path d={path} strokeWidth="10" />
        <path
          d={path}
          stroke={yellow}
          strokeWidth="4"
          strokeDasharray="6 24"
          strokeDashoffset={-t * voltage * 60}
        />
        <path d="M42 124H108M58 156H92" strokeWidth="7" />
        <rect
          x="312"
          y="88"
          width="66"
          height="104"
          rx="25"
          stroke="none"
          fill={red}
          opacity={power / 12}
        />
        <rect x="326" y="94" width="38" height="92" rx="7" fill={paper} />
        <path
          d="M345 95V104L334 110L356 122L334 134L356 146L334 158L356 170L345 176V185"
          strokeWidth="4"
        />
        <g
          stroke="none"
          fontSize="18"
          fill={ink}
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="40" y="113">
            +
          </text>
          <text x="40" y="166">
            −
          </text>
          <text x="207" y="125">
            {voltage} V · {Number(current.toFixed(3))} A
          </text>
          <text x="207" y="158">
            {Number(power.toFixed(3))} W
          </text>
        </g>
      </>
    );
  },
};
