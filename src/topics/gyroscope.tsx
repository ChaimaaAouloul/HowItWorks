import { type Topic, blue, ink, paper, range, red, yellow } from "./types";

const centerX = 210;
const centerY = 133;
const peakDriveSpeed = 0.05;

function sense(t: number, degreesPerSecond: number) {
  const phase = Math.PI * 2 * t;
  const velocity = peakDriveSpeed * Math.cos(phase);
  const angularRate = (degreesPerSecond * Math.PI) / 180;
  const acceleration = -2 * angularRate * velocity;
  const x = centerX + 36 * Math.sin(phase);
  const y = centerY - 50 * acceleration;
  return { velocity, acceleration, x, y };
}

function spring(from: number, to: number, y: number) {
  const coils = range(9).map(
    (index) =>
      `L${from + ((to - from) * (index + 1)) / 10} ${y + 6 * (index % 2 ? -1 : 1)}`,
  );
  return `M${from} ${y}${coils.join("")}L${to} ${y}`;
}

function movement(value: number, positive: string, negative: string) {
  if (Math.abs(value) < 0.0001) return "zero";
  return value > 0 ? positive : negative;
}

export const gyroscope: Topic = {
  id: "gyroscope",
  title: "Gyroscopes in phones",
  category: "Technology",
  color: "#cbdbec",
  summary:
    "A chip can tell how fast a phone turns by vibrating a tiny weight. Set the rotation rate and watch the mass shift sideways.",
  steps: [
    [
      "Drive the mass",
      "A drive circuit keeps a tiny mass moving left and right on flexible supports. With zero rotation, the model shows only this driven motion.",
      "Vibrating mass",
    ],
    [
      "Rotate the chip",
      "During rotation, a moving mass feels a sideways effect in the chip’s frame. The Coriolis effect flips direction when the mass changes direction or when the chip turns the other way.",
      "Sideways motion",
    ],
    [
      "Measure the gaps",
      "One gap gets smaller as the opposite one grows. The two capacitances change in opposite directions. Comparing the signal with the driven motion reveals how fast and which way the chip is rotating.",
      "Sense electrodes",
    ],
  ],
  stepTimes: [0.17, 0.48, 0.91],
  fact: "A phone combines gyroscope readings with other sensors when it estimates orientation. The gyroscope measures turning rate around each of its sensing axes.",
  detail:
    "This top-down diagram shows one idealized axis, with positive rotation counterclockwise and positive sense acceleration upward. The Coriolis term in the chip frame is −2 Ω × v, shown for a driven speed peaking at 0.05 m/s. The picture exaggerates displacement and uses a stiff, quasi-static sense response in phase with that term. Actual MEMS designs use different resonators and electrode geometries, and their electronics account for phase, damping, scale factor and bias.",
  source:
    "https://www.analog.com/en/resources/analog-dialogue/articles/imems-angular-rate-sensing-gyroscope.html",
  quiz: [
    "At the same point in the driven motion, what happens if the chip turns the other way?",
    "The sideways acceleration reverses",
    "The mass stops vibrating",
    "Both sensing gaps shrink together",
  ],
  parameter: ["Rotation rate", -180, 180, 90, "°/s"],
  labelPositions: [
    [100, 57],
    [307, 57],
    [311, 221],
  ],
  points(t, rate) {
    const { x, y } = sense(t, rate);
    return [
      [x, y],
      [x + 25, y],
      [263, 186],
    ];
  },
  describeReading(t, rate) {
    const { velocity, acceleration } = sense(t, rate);
    const drive = movement(velocity, "right", "left");
    const lateral = movement(acceleration, "upward", "downward");
    return `Rotation rate ${rate} degrees per second. Drive velocity ${drive}. Sideways acceleration ${lateral}${lateral === "zero" ? "" : `, ${Math.abs(acceleration).toFixed(3)} meters per second squared`}.`;
  },
  draw(t, rate) {
    const { velocity, acceleration, x, y } = sense(t, rate);
    const signed = Math.abs(acceleration) < 0.0001 ? 0 : acceleration;
    return (
      <>
        <rect x="36" y="59" width="348" height="145" rx="19" fill={paper} />
        <path d="M59 133H362" strokeDasharray="4 6" opacity=".4" />
        {[79, 186].map((electrode) => (
          <g key={electrode}>
            <rect
              x="136"
              y={electrode - 4}
              width="148"
              height="8"
              rx="3"
              fill={blue}
            />
            <path d={`M284 ${electrode}H349`} stroke={blue} strokeWidth="2" />
            <circle cx="350" cy={electrode} r="4" fill={paper} stroke={blue} />
          </g>
        ))}
        <path d={spring(55, x - 23, y)} strokeWidth="2.2" />
        <path d={spring(x + 23, 365, y)} strokeWidth="2.2" />
        <rect
          x={x - 23}
          y={y - 14}
          width="46"
          height="28"
          rx="5"
          fill={yellow}
        />
        {Math.abs(velocity) > 0.001 && (
          <path
            d="M-15 0H15m-7-5 7 5-7 5"
            transform={`translate(${x} ${y}) scale(${Math.sign(velocity)} 1)`}
            strokeWidth="2"
          />
        )}
        {signed !== 0 && (
          <path
            d="M0 0V-22m-4 7 4-7 4 7"
            transform={`translate(${x + 32} ${y}) scale(1 ${Math.sign(signed)})`}
            stroke={red}
            strokeWidth="3"
          />
        )}
        <g fill={ink} stroke="none" textAnchor="middle" fontWeight="bold">
          <text x={centerX} y="25" fontSize="16">
            {rate === 0
              ? "No rotation"
              : `${Math.abs(rate)} °/s ${rate > 0 ? "counterclockwise" : "clockwise"}`}
          </text>
          <text x={centerX} y="261" fontSize="16">
            Sideways acceleration {signed.toFixed(3)} m/s²
          </text>
        </g>
      </>
    );
  },
};
