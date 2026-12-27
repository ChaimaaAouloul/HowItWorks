import { type Topic, range, blue, ink, red, paper, yellow } from "./types";

const source = 43;
const scale = 2;
const duration = 60;
const station = (distance: number) => source + scale * distance;

function wave(
  t: number,
  distance: number,
  speed: number,
  y: number,
  color: string,
  name: string,
) {
  const elapsed = duration * t;
  const arrival = distance / speed;
  const front = source + scale * speed * elapsed;
  const receiver = station(distance);
  return (
    <g transform={`translate(0 ${y})`}>
      <path d="M43 0H380" strokeDasharray="2 6" strokeWidth="1" />
      <text
        x="14"
        y="6"
        fontSize="18"
        fontWeight="bold"
        fill={ink}
        stroke="none"
      >
        {name}
      </text>
      {range(29).map((i) => {
        const x = source + 12 * i;
        const age = elapsed - (x - source) / (scale * speed);
        const displacement =
          age > 0 && age < 10
            ? Math.sin((age * Math.PI) / 5) * Math.sin((age * Math.PI) / 10)
            : 0;
        return (
          <circle
            key={i}
            cx={x + (name === "P" ? 7 * displacement : 0)}
            cy={name === "S" ? 23 * displacement : 0}
            r="4"
            fill={color}
            stroke="none"
          />
        );
      })}
      {front <= 380 && (
        <path
          transform={`translate(${front} 0)`}
          d="M0 -23V23"
          stroke={color}
          strokeWidth="2"
        />
      )}
      <rect
        x={receiver - 8}
        y="-8"
        width="16"
        height="16"
        fill={elapsed >= arrival ? yellow : paper}
      />
      <text
        x={receiver}
        y="35"
        textAnchor="middle"
        fontWeight="bold"
        fontSize="15"
        fill={ink}
        stroke="none"
      >
        {name} · {arrival.toFixed(1)} s
      </text>
    </g>
  );
}

export const earthquake: Topic = {
  id: "earthquake",
  title: "Earthquake waves",
  category: "Nature",
  color: "#bde0ff",
  summary:
    "An earthquake sends different kinds of waves through rock. Watch one station register two arrivals, then move it farther away and compare the delay.",
  steps: [
    [
      "Compress the rock",
      "A sudden slip on a fault releases energy. The fast P wave squeezes and stretches the rock. Blue dots move back and forth along the path.",
      "P wave",
    ],
    [
      "Shake sideways",
      "The slower S wave moves rock across the direction of travel. The red dots move up and down as the pulse travels right.",
      "S wave",
    ],
    [
      "Compare arrivals",
      "The squares turn yellow as each wave reaches the same station. Move the station farther from the source. The faster wave builds a bigger lead.",
      "Station",
    ],
  ],
  fact: "One station can estimate how far away an earthquake was. Seismologists combine records from several stations to work out where it began.",
  detail:
    "The two rows show different motions along the same straight path in uniform solid rock. The example speeds are 5 km/s for P waves and 3 km/s for S waves. At distance d in kilometers, the delay is d/3 − d/5 seconds. Actual speeds depend on the material. The animation compresses 60 seconds into one loop and exaggerates particle motion.",
  quiz: [
    "If the distance doubles in this uniform rock, what happens to the time between arrivals?",
    "It doubles",
    "It halves",
    "It stays the same",
  ],
  source:
    "https://www.usgs.gov/programs/earthquake-hazards/seismographs-keeping-track-earthquakes",
  parameter: ["Station distance", 30, 150, 90, "km"],
  points: (t, d) => [
    [Math.min(380, source + scale * 5 * duration * t), 90],
    [Math.min(380, source + scale * 3 * duration * t), 173],
    [station(d), 145],
  ],
  draw(t, d) {
    const x = station(d);
    return (
      <>
        <path d={`M${x} 63V198`} strokeWidth="2" opacity=".6" />
        {wave(t, d, 5, 90, blue, "P")}
        {wave(t, d, 3, 173, red, "S")}
        <text
          x="210"
          y="247"
          textAnchor="middle"
          fontWeight="bold"
          fontSize="16"
          stroke="none"
          fill={ink}
        >
          Gap · {(d / 3 - d / 5).toFixed(1)} s
        </text>
      </>
    );
  },
};
