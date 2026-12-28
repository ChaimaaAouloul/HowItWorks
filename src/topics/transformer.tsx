import { type Topic, blue, ink, paper, range, yellow } from "./types";

const inputTurns = 6;
const peakVoltage = 12;

function readings(time: number, turns: number) {
  const phase = 2 * Math.PI * time;
  const input = peakVoltage * Math.sin(phase);
  const output = (input * turns) / inputTurns;
  const flux = Math.cos(phase);
  return { input, output, flux };
}

const volts = (v: number) => (Math.abs(v) < 0.05 ? "0.0" : v.toFixed(1));

function Coil({ turns, output = false }: { turns: number; output?: boolean }) {
  const x = 101;
  const terminal = 40;
  const color = output ? blue : "#c0502c";
  const top = 139 - 4 * turns;
  const bottom = 139 + 4 * turns;
  return (
    <g transform={output ? "translate(420 0) scale(-1 1)" : undefined}>
      <path
        d={`M${terminal} 119V90H68V${top}H${x - 24} M${terminal} 159V188H68V${bottom}H${x + 24}`}
        strokeWidth="3"
      />
      {range(turns).map((i) => (
        <path
          key={i}
          data-turn={output ? "output" : "input"}
          d={`M${x - 24} ${top + i * 8} q24 6 48 8`}
          stroke={color}
          strokeWidth="5"
        />
      ))}
    </g>
  );
}

export const transformer: Topic = {
  id: "transformer",
  title: "Electrical transformers",
  category: "Infrastructure",
  color: "#f8dfb1",
  summary:
    "Power lines carry electricity at high voltage. A transformer uses a changing magnetic field to switch between high and low voltages.",
  steps: [
    [
      "Apply alternating voltage",
      "The source changes polarity every half cycle. The input winding creates a changing magnetic field in the iron core.",
      "Input winding",
    ],
    [
      "Track the field",
      "The core guides magnetic flux through both windings. The arrows reverse when the field reverses. At the instant the field reaches its strongest value, it stops changing for a moment and the output voltage is zero.",
      "Iron core",
    ],
    [
      "Change the turns",
      "Each loop picks up the same induced voltage. Add more turns to the output winding to step voltage up, or use fewer turns to step it down.",
      "Output winding",
    ],
  ],
  stepTimes: [0.25, 0.5, 0.75],
  parameter: ["Output turns", 2, 12, 9, "turns"],
  fact: "Raising voltage lets transmission lines carry the same power at lower current, reducing heat loss in the wires.",
  detail:
    "In an ideal transformer the same flux links every turn. Faraday’s law makes the induced voltage proportional to the rate of change of flux and the turn count. With matching terminal polarity, Vout/Vin = Nout/Nin. The meters show instantaneous voltages over one slowed AC cycle with a 12 V peak input. Arrow length indicates relative flux. The schematic omits resistance, magnetic losses and leakage, and shows only the front of each turn.",
  quiz: [
    "With six input turns, how many output turns double the peak voltage?",
    "Twelve",
    "Three",
    "Six",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/23-7-transformers",
  labelPositions: [
    [88, 24],
    [210, 24],
    [332, 24],
  ],
  points: () => [
    [101, 122],
    [155, 65],
    [319, 139],
  ],
  describeReading(t, turns) {
    const { input, output, flux } = readings(t, turns);
    return `Input ${volts(input)} volts. Output ${volts(output)} volts. Magnetic flux ${Math.round(100 * flux)} percent of positive peak.`;
  },
  draw(t, turns) {
    const { input, output, flux } = readings(t, turns);
    const length = Math.abs(flux) * 55;
    return (
      <>
        <rect
          x="101"
          y="69"
          width="218"
          height="140"
          rx="12"
          strokeWidth="39"
        />
        <rect
          x="101"
          y="69"
          width="218"
          height="140"
          rx="12"
          stroke="#667383"
          strokeWidth="34"
        />
        {[69, 209].map((y, i) => (
          <g
            key={y}
            transform={`translate(210 ${y}) rotate(${(flux < 0 ? 180 : 0) + 180 * i})`}
          >
            {length > 1 && (
              <path
                d={`M${-length / 2} 0h${length}m-6 -6 6 6-6 6`}
                stroke={yellow}
                strokeWidth="4"
              />
            )}
          </g>
        ))}
        <Coil turns={inputTurns} />
        <Coil turns={turns} output />
        <circle cx="40" cy="139" r="20" fill={paper} />
        <path d="M27 139q6 -17 13 0t13 0" />
        <circle cx="380" cy="139" r="20" fill={paper} />
        <g
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="380" y="145">
            V
          </text>
          <text x="210" y="123">
            Turns
          </text>
          <text x="210" y="149" fontSize="22">
            {inputTurns} : {turns}
          </text>
          <text x="210" y="172">
            {turns === inputTurns
              ? "Equal voltage"
              : turns > inputTurns
                ? "Step up"
                : "Step down"}
          </text>
          <text x="101" y="259">
            In {volts(input)} V
          </text>
          <text x="319" y="259">
            Out {volts(output)} V
          </text>
        </g>
      </>
    );
  },
};
