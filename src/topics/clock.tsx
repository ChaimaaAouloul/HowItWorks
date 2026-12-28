import { type Topic, blue, red, ink, paper, yellow, range } from "./types";

function wheel(
  teeth: number,
  x: number,
  y: number,
  angle: number,
  color: string,
) {
  const radius = teeth * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} strokeWidth="1.5">
      <circle r={radius - 2} fill={color} />
      {range(teeth).map((i) => (
        <path
          key={i}
          transform={`rotate(${(360 * i) / teeth})`}
          d={`M${radius - 2.5} -3 l5 1 v4 l-5 1`}
          fill={color}
        />
      ))}
      <path d={`M0 0 V${4 - radius}`} strokeWidth="4" stroke={paper} />
      <circle r="4" fill={ink} />
    </g>
  );
}

export const clock: Topic = {
  id: "clock",
  title: "Mechanical clock hands",
  category: "Machines",
  color: "#e3defd",
  summary:
    "A clock’s long hand goes around twelve times while its short hand goes around once. Look under the dial to see how two pairs of gears keep them together.",
  steps: [
    [
      "Start with the minute hand",
      "The clock turns the blue gear once an hour. The long blue hand rides on the same shaft. Follow the white mark on the blue gear through a turn.",
      "Minute gear",
    ],
    [
      "Slow the motion",
      "The blue gear has 10 teeth. It drives a yellow wheel with 30 teeth in the opposite direction. The smaller yellow gear below shares that wheel’s shaft, so both turn at one third of the input speed.",
      "Shared shaft",
    ],
    [
      "Drive the hour hand",
      "The 8 yellow teeth drive 32 red teeth, slowing the motion by another factor of four. The second reversal makes the short red hand move clockwise too.",
      "Hour wheel",
    ],
  ],
  stepTimes: [0.125, 0.5, 0.875],
  fact: "At half past three, the hour hand already points halfway between three and four. The gears keep moving between hour marks.",
  detail:
    "Clockmakers call this reduction train the motion work. Here the speed ratio is (10/30) × (8/32) = 1/12. The drawing separates the two gear layers vertically. On a clock the red wheel turns on a sleeve around the blue shaft. The tooth counts are an example, with simplified tooth shapes. One loop represents twelve hours at a steady rate, leaving out the escapement.",
  quiz: [
    "How far does the hour hand move during one full turn of the minute hand?",
    "One twelfth of a turn",
    "One third of a turn",
    "Four full turns",
  ],
  source: "https://en.wikipedia.org/wiki/Wheel_train#Motion_work",
  parameter: ["Starting hour", 1, 12, 3, "o’clock"],
  labelPositions: [
    [138, 25],
    [218, 25],
    [80, 255],
  ],
  points: () => [
    [80, 95],
    [140, 95],
    [80, 190],
  ],
  draw: (t, start) => {
    const hours = 12 * t;
    const minutes = Math.floor(hours * 60);
    const hour = (start + Math.floor(minutes / 60)) % 12 || 12;
    const minuteAngle = hours * 360;
    const intermediate = -minuteAngle / 3;
    const hourAngle = (start + hours) * 30;
    return (
      <>
        <path d="M140 95V190" strokeDasharray="5 6" />
        {wheel(10, 80, 95, minuteAngle, blue)}
        {wheel(30, 140, 95, intermediate + 6, yellow)}
        {wheel(8, 140, 190, intermediate, yellow)}
        {wheel(32, 80, 190, minuteAngle / 12 + 180 / 32, red)}
        <g transform="translate(304 139)">
          <circle r="87" fill={paper} />
          {range(12).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 30})`}
              d="M0 -76V-67"
              strokeWidth={i % 3 === 0 ? 6 : 3}
            />
          ))}
          <path
            data-hand="hour"
            transform={`rotate(${hourAngle})`}
            d="M0 6V-43"
            stroke={red}
            strokeWidth="11"
          />
          <path
            data-hand="minute"
            transform={`rotate(${minuteAngle})`}
            d="M0 8V-62"
            stroke={blue}
            strokeWidth="6"
          />
          <circle r="6" fill={ink} />
        </g>
        <text
          x="304"
          y="259"
          fill={ink}
          stroke="none"
          fontSize="22"
          fontWeight="bold"
          textAnchor="middle"
        >
          {hour}:{String(minutes % 60).padStart(2, "0")}
        </text>
      </>
    );
  },
};
