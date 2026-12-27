import { type Topic, range, yellow, paper, ink, blue, red } from "./types";

const frontTeeth = 42;
const pitchRadius = (teeth: number) => 1.1 * teeth;
const centerY = 136;
const rearX = 98;
const frontX = 291;
const frontRadius = pitchRadius(frontTeeth);

function sprocket(x: number, teeth: number, turns: number, fill: string) {
  const radius = pitchRadius(teeth);
  return (
    <g transform={`translate(${x} ${centerY}) rotate(${turns * 360})`}>
      <circle r={radius} fill={fill} />
      {range(teeth).map((i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / teeth})`}
          d={`M0 ${-radius + 5}V${-radius}`}
          strokeWidth="2"
        />
      ))}
      <path d={`M0 0V${-radius + 9}`} stroke={red} strokeWidth="5" />
      <circle r="5" fill={ink} />
    </g>
  );
}

export const bike: Topic = {
  id: "bike",
  title: "Bicycle gears",
  category: "Transportation",
  color: "#c8dbfb",
  summary:
    "Each turn of the pedals pulls the chain around two sprockets. Shift to a different rear sprocket and see how far the wheel rolls.",
  steps: [
    [
      "Turn the pedals",
      "The pedal crank turns the front chainring. One full turn pulls the chain through 42 tooth spaces.",
      "Front chainring",
    ],
    [
      "Drive the rear wheel",
      "The chain pulls the rear sprocket. While you pedal forward, that sprocket drives the hub and rear wheel together.",
      "Rear sprocket",
    ],
    [
      "Choose a gear",
      "Try 14 rear teeth, then 28. The wheel turns three times per pedal turn with 14 teeth and one and a half times with 28. A larger rear sprocket gives the wheel more torque for the same pedal torque.",
      "Rear wheel",
    ],
  ],
  fact: "Cyclists usually choose a larger rear sprocket for a steep climb. A smaller rear sprocket helps them travel farther at the same pedaling rhythm.",
  detail:
    "Wheel turns per pedal turn equal front teeth divided by rear teeth. Multiply by wheel circumference to get distance per pedal turn on a rolling bike. This drive-side view shows only the rear wheel. The chosen gear stays engaged throughout the loop. Playback resets after one pedal turn.",
  quiz: [
    "How many times does the wheel turn for one pedal turn with 21 rear teeth?",
    "Twice",
    "Once",
    "Four times",
  ],
  source: "https://www.sheldonbrown.com/gain.html",
  parameter: ["Rear sprocket", 14, 34, 21, "teeth"],
  points: () => [
    [291, 136],
    [98, 136],
    [98, 213],
  ],
  draw(t, teeth) {
    const ratio = frontTeeth / teeth;
    const rearRadius = pitchRadius(teeth);
    const angle = Math.asin((frontRadius - rearRadius) / (frontX - rearX));
    const rear = rearX - rearRadius * Math.sin(angle);
    const front = frontX - frontRadius * Math.sin(angle);
    const rearHeight = rearRadius * Math.cos(angle);
    const frontHeight = frontRadius * Math.cos(angle);
    const chain = `M${rear} ${centerY - rearHeight}L${front} ${centerY - frontHeight}A${frontRadius} ${frontRadius} 0 1 1 ${front} ${centerY + frontHeight}L${rear} ${centerY + rearHeight}A${rearRadius} ${rearRadius} 0 0 1 ${rear} ${centerY - rearHeight}Z`;
    return (
      <>
        <g
          transform={`translate(${rearX} ${centerY}) rotate(${t * ratio * 360})`}
        >
          <circle r="77" fill={paper} strokeWidth="8" />
          {range(12).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 30})`}
              d="M0 -15V-71"
              stroke={blue}
              strokeWidth="2"
            />
          ))}
          <circle cy="-67" r="6" fill={red} />
        </g>
        <path d="M98 136L237 71L291 136L98 136" stroke={blue} strokeWidth="8" />
        {sprocket(rearX, teeth, t * ratio, yellow)}
        {sprocket(frontX, frontTeeth, t, blue)}
        <path d={chain} strokeWidth="7" />
        <path
          d={chain}
          stroke={paper}
          strokeDasharray="2 5"
          strokeDashoffset={-42 * t * 7}
        />
        <g transform={`translate(${frontX} ${centerY}) rotate(${360 * t})`}>
          <path d="M0 0H62" strokeWidth="9" />
          <rect x="52" y="-6" width="24" height="12" rx="3" fill={yellow} />
        </g>
        <text
          x="210"
          y="249"
          textAnchor="middle"
          fill={ink}
          stroke="none"
          fontSize="17"
          fontWeight="bold"
        >
          1 pedal turn → {Number(ratio.toFixed(2))} wheel turns
        </text>
      </>
    );
  },
};
