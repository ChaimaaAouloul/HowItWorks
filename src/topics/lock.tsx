import { type Topic, blue, ink, paper, range } from "./types";

const progress = (value: number) => Math.max(0, Math.min(1, value));

export const lock: Topic = {
  id: "lock",
  title: "Canal locks",
  category: "Infrastructure",
  color: "#d2e7fc",
  summary:
    "A boat reaches a stretch of canal at a different height. Watch water from the higher canal lift the boat inside a gated chamber.",
  steps: [
    [
      "Enter at the lower level",
      "The chamber begins level with the lower canal. The lower gate opens so the boat can enter, then closes behind it.",
      "Lower gate",
    ],
    [
      "Fill the chamber",
      "The upper gate stays closed. Water flows from the higher canal through a small sluice, making the boat float upward with the rising surface.",
      "Upper sluice",
    ],
    [
      "Leave at the upper level",
      "When the water on both sides of the upper gate is level, the sluice closes and the upper gate can open. The boat moves into the upper canal.",
      "Upper gate",
    ],
  ],
  stepTimes: [0.15, 0.5, 0.86],
  fact: "The boat rises because it floats on water entering the chamber. A pump is not needed for the upward trip when the higher canal supplies the water.",
  detail:
    "A lock is a chamber with a gate and sluice at each end. The upper gate remains shut until the chamber reaches the upstream water level. The lower gate is closed before filling. The animation simplifies the flow rate, gate movements (shown as retracting panels) and the preparation of a chamber that starts at the lower level. The parameter varies the height difference, and the lower waterline stays fixed.",
  quiz: [
    "When is it possible to open the upper gate for the boat?",
    "When the chamber and upper canal are level",
    "While the chamber is filling",
    "Before the lower gate closes",
  ],
  source:
    "https://canalrivertrust.org.uk/canals-and-rivers/how-does-a-canal-lock-work",
  parameter: ["Height difference", 1, 5, 3, "m"],
  labelPositions: [
    [118, 25],
    [263, 25],
    [317, 25],
  ],
  points: (t, height) => [
    [101, t < 0.25 ? 222 : 177],
    [305, 205],
    [305, t > 0.75 ? 222 : 192 - 21 * height],
  ],
  draw(t, height) {
    const lower = 192;
    const upper = lower - height * 21;
    const filling = progress(3 * t - 1);
    const level = lower + (upper - lower) * filling;
    const boatX =
      53 +
      150 * progress((t - 0.04) / 0.19) +
      155 * progress((t - 0.76) / 0.19);
    const lowerOpen = t < 0.25;
    const upperOpen = t > 0.75;
    const flowing = filling > 0 && filling < 1;
    return (
      <>
        {[
          [14, 101, lower],
          [101, 305, level],
          [305, 406, upper],
        ].map(([left, right, y]) => (
          <g key={left}>
            <rect
              x={left}
              y={y}
              width={right - left}
              height={234 - y}
              fill={blue}
              fillOpacity=".55"
              stroke="none"
            />
            <path d={`M${left} ${y} H${right}`} stroke={blue} />
          </g>
        ))}
        <path d="M14 234H406" strokeWidth="5" />
        <path
          data-gate="lower"
          data-open={lowerOpen}
          d={lowerOpen ? "M101 230V215" : "M101 230V165"}
          strokeWidth="9"
        />
        <path
          data-gate="upper"
          data-open={upperOpen}
          d={upperOpen ? "M305 230V215" : `M305 230V${upper - 14}`}
          strokeWidth="9"
        />
        {flowing && (
          <g>
            <path d="M323 205H260" stroke={paper} strokeWidth="10" />
            {range(3).map((i) => (
              <path
                key={i}
                transform={`translate(${319 - 19 * i - ((filling * 95) % 19)} 205)`}
                d="M0 -4L-5 0L0 4"
                strokeWidth="2"
                stroke={blue}
              />
            ))}
          </g>
        )}
        <g data-boat="" transform={`translate(${boatX} ${level})`}>
          <path d="M-37 -9H35L25 6H-26Z" fill="#ffcc46" strokeWidth="2" />
          <path d="M-21 -10V-31H12V-10Z" fill={paper} strokeWidth="2" />
          <path d="M-25 -32H16" strokeWidth="5" />
          <rect
            x="-13"
            y="-25"
            width="17"
            height="9"
            fill={blue}
            strokeWidth="1.5"
          />
        </g>
        <g
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
        >
          <text x="58" y="258">
            Lower
          </text>
          <text x="358" y="258">
            Higher
          </text>
          <text x="202" y="258">
            {height} m rise
          </text>
        </g>
      </>
    );
  },
};
