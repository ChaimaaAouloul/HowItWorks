import { type Topic, blue, ink, paper, red, yellow } from "./types";

const metersPerMicrosecond = 299.792458;
const rangeMeters = 20_200_000;
const flightMs = rangeMeters / metersPerMicrosecond / 1000;
const arrival = 0.56;

function signal(t: number, clockOffset: number) {
  const fraction = Math.min(1, t / arrival);
  const error = clockOffset * metersPerMicrosecond;
  return {
    arrived: t >= arrival,
    time: fraction * flightMs,
    y: 79 + fraction * 108,
    error,
    marker: 296 + error / 20,
  };
}

export const gps: Topic = {
  id: "gps",
  title: "GPS signal timing",
  category: "Technology",
  color: "#c5ddfa",
  summary:
    "GPS satellites broadcast the time. See why a tiny clock error in your phone can change the distance it measures by hundreds of meters.",
  steps: [
    [
      "Send a time stamp",
      "A radio signal leaves the satellite. The receiver knows when it was sent from the satellite’s timing code.",
      "GPS satellite",
    ],
    [
      "Time the journey",
      "The receiver compares the signal’s time stamp with its own clock. Multiply the travel time by the speed of light to estimate the distance.",
      "Receiver",
    ],
    [
      "Check the clock",
      "The scale magnifies the distance error. A fast receiver clock adds extra travel time. A slow one shortens it. Set the offset to zero to see the ideal measurement.",
      "Range error",
    ],
  ],
  stepTimes: [0.24, 0.61, 0.93],
  parameter: ["Receiver clock offset", -5, 5, 1, "µs"],
  fact: "A radio signal travels almost 300 meters in one microsecond. That’s one millionth of a second.",
  detail:
    "The example fixes the satellite 20,200 km directly above the receiver. In vacuum, travel time is distance divided by 299,792,458 m/s. Adding a receiver clock offset to that time yields an apparent distance called pseudorange when multiplied by light speed. A GPS receiver normally uses at least four satellites to solve for three position coordinates and its clock offset. The scale shows the error in one range measurement, not the final position error. Satellite clock corrections, motion, air and reflected signals are omitted.",
  source: "https://gssc.esa.int/navipedia/index.php/GNSS_Basic_Observables",
  quiz: [
    "How does a receiver clock that runs 1 microsecond ahead affect this measurement?",
    "The measured range is about 300 meters too long",
    "The signal travels faster",
    "The measured range is about 300 meters too short",
  ],
  labelPositions: [
    [263, 34],
    [124, 246],
    [298, 235],
  ],
  points(t, offset) {
    return [
      [112, 55],
      [97, 205],
      [signal(t, offset).marker, 177],
    ];
  },
  describeReading(t, offset) {
    const { arrived, time, error } = signal(t, offset);
    if (!arrived)
      return `Signal in flight for ${time.toFixed(3)} milliseconds.`;
    return `True travel time ${time.toFixed(3)} milliseconds. Measured time ${(time + offset / 1000).toFixed(3)} milliseconds. Range error ${Math.round(error)} meters.`;
  },
  draw(t, offset) {
    const { arrived, time, y, error, marker } = signal(t, offset);
    return (
      <>
        <path d="M-20 235Q94 180 212 235T440 242V290H-20Z" fill="#8fcaa0" />
        <path d="M43 53H149" strokeWidth="6" />
        {[25, 123].map((x) => (
          <g key={x} transform={`translate(${x} 40)`}>
            <rect width="43" height="26" rx="2" fill={blue} />
            <path
              d="M14 1V25M29 1V25M1 13H42"
              stroke={paper}
              strokeWidth="1.3"
            />
          </g>
        ))}
        <rect x="76" y="33" width="38" height="36" rx="6" fill={yellow} />
        <path d="M78 78Q95 53 112 78Z" fill={paper} />
        <path d="M95 79V187" strokeDasharray="4 6" strokeWidth="2" />
        <path d={`M95 79V${y}`} stroke={blue} strokeWidth="4" />
        {!arrived && (
          <path d={`M78 ${y - 5}q17 10 34 0`} stroke={red} strokeWidth="5" />
        )}
        <rect x="83" y="187" width="24" height="34" rx="5" fill={paper} />
        <rect
          x="88"
          y="192"
          width="14"
          height="21"
          rx="2"
          fill={arrived ? yellow : ink}
          stroke="none"
        />
        <g
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
        >
          <text x="296" y="71">
            {arrived ? "Measured time" : "In flight"}
          </text>
          <text x="296" y="98" fontSize="23">
            {(time + (arrived ? offset / 1000 : 0)).toFixed(3)} ms
          </text>
          <text x="296" y="135">
            Range error
          </text>
          <text x="296" y="157">
            {arrived ? Math.round(error) + " m" : "Awaiting signal"}
          </text>
        </g>
        <path
          d="M221 177H371M221 171V183M296 169V185M371 171V183"
          strokeWidth="2"
        />
        {arrived && (
          <>
            <path d={`M296 177H${marker}`} stroke={red} strokeWidth="6" />
            <circle cx={marker} cy="177" r="6" fill={yellow} />
          </>
        )}
        {[-1500, 0, 1500].map((value) => (
          <text
            key={value}
            x={296 + value / 20}
            y="201"
            fill={ink}
            stroke="none"
            fontSize="13"
            textAnchor="middle"
          >
            {value}
          </text>
        ))}
      </>
    );
  },
};
