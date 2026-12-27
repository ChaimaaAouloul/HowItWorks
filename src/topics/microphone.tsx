import { type Topic, blue, red, ink, paper, yellow, range } from "./types";

const phase = (t: number) => 4 * Math.PI * t;
const shift = (t: number, amplitude: number) =>
  0.11 * amplitude * Math.sin(phase(t));
const voltage = (t: number, amplitude: number) =>
  amplitude * Math.cos(phase(t));

export const microphone: Topic = {
  id: "microphone",
  title: "Dynamic microphones",
  category: "Technology",
  color: "#ade5d4",
  summary:
    "A singer’s voice shakes a thin membrane. A coil attached to it moves in a magnetic field, turning sound into a changing voltage.",
  steps: [
    [
      "Catch a sound",
      "Bands of compressed air travel toward the thin diaphragm. The changing pressure makes it vibrate. Set the amplitude to zero to see silence.",
      "Diaphragm",
    ],
    [
      "Move the wire",
      "The diaphragm carries a coil of wire back and forth in the gap of a fixed magnet. The faster the wire moves across the field, the larger the voltage it generates.",
      "Moving coil",
    ],
    [
      "Read the signal",
      "The red dot shows the voltage now. At each end of the coil’s travel it briefly stops and the voltage crosses zero. Reversing direction flips the sign.",
      "Voltage",
    ],
  ],
  fact: "A moving-coil stage microphone and a loudspeaker use similar parts. One turns motion into an electrical signal and the other turns an electrical signal into motion.",
  detail:
    "This slow-motion cross-section assumes a single steady tone and sinusoidal diaphragm motion. In a uniform radial magnetic field, the open-circuit voltage is proportional to coil velocity. For displacement A sin(ωt), velocity is Aω cos(ωt). The scale is relative to the peak voltage at full amplitude, with rightward motion defined as positive. Motion is exaggerated.",
  quiz: [
    "When is the voltage magnitude greatest in this model?",
    "When the coil moves fastest",
    "When the coil turns around",
    "When the diaphragm is still",
  ],
  source: "https://www.shure.com/en-US/insights/mic-basics-transducers",
  parameter: ["Vibration amplitude", 0, 100, 75, "%"],
  points: (t, a) => [
    [119 + shift(t, a), 174],
    [178 + shift(t, a), 164],
    [383, 140 - voltage(t, a) * 0.48],
  ],
  draw(t, a) {
    const output = voltage(t, a);
    const trace = range(101).map((i) => {
      const past = t - (100 - i) / 200;
      return `${273 + i * 1.1},${140 - 0.48 * voltage(past, a)}`;
    });
    return (
      <>
        {range(9).map((i) => (
          <g
            key={i}
            transform={`translate(${15 + 11 * i + shift(t + (104 - 11 * i) / 160, a) * 0.65} 0)`}
          >
            {range(9).map((j) => (
              <circle
                key={j}
                cy={76 + 16 * j}
                r="2.8"
                fill={ink}
                stroke="none"
              />
            ))}
          </g>
        ))}
        <path d="M160 80H240V200H160V180H212V100H160Z" fill={blue} />
        <path d="M151 127H212V153H151Z" fill={paper} />
        <g transform={`translate(${shift(t, a)} 0)`}>
          <path d="M119 65V215" strokeWidth="8" />
          <path d="M119 109H195V119H119ZM119 161H195V171H119Z" fill={yellow} />
          {range(6).map((i) => (
            <path key={i} d={`M${161 + 6 * i} 109v10m0 42v10`} stroke={red} />
          ))}
        </g>
        <rect x="261" y="73" width="134" height="134" rx="12" fill={paper} />
        <path d="M268 140H389" strokeDasharray="3 6" strokeWidth="2" />
        <polyline points={trace.join(" ")} stroke={red} />
        <circle cx="383" cy={140 - output * 0.48} r="5" fill={red} />
        <text
          x="210"
          y="239"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill={ink}
          stroke="none"
        >
          {Math.round(output)}% of peak
        </text>
      </>
    );
  },
};
