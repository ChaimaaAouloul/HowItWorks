import { type Topic, blue, yellow, ink, paper, range } from "./types";
const tilt = (23.4 * Math.PI) / 180;
// Place the north solstice at the first step marker.
const declination = (t: number) =>
  Math.asin(Math.sin(tilt) * Math.cos(2 * Math.PI * year(t)));
const year = (t: number) => t - 1 / 6;
const orbit = (t: number) =>
  [
    210 + 144 * Math.cos(2 * Math.PI * year(t)),
    140 + 83 * Math.sin(2 * Math.PI * year(t)),
  ] as [number, number];
function daylight(t: number, lat: number) {
  const hourAngle = -Math.tan((lat * Math.PI) / 180) * Math.tan(declination(t));
  return (Math.acos(Math.max(-1, Math.min(1, hourAngle))) * 24) / Math.PI;
}
export const seasons: Topic = {
  id: "seasons",
  title: "Seasons",
  category: "Nature",
  color: "#d4e3aa",
  summary:
    "Earth’s axis keeps its tilt as Earth circles the Sun. A hemisphere tilted toward the Sun gets longer days and more direct sunlight.",
  steps: [
    [
      "Northern summer",
      "At the June solstice, the north tilts most toward the Sun. Try a high northern latitude and see how long daylight lasts.",
      "Earth",
    ],
    [
      "Equinox",
      "Around the September equinox, neither hemisphere tilts toward the Sun. Day and night are nearly equal.",
      "Sun",
    ],
    [
      "Northern winter",
      "At the December solstice, the south tilts most toward the Sun. Change to a southern latitude and compare.",
      "Earth",
    ],
  ],
  stepTimes: [1 / 6, 5 / 12, 2 / 3],
  fact: "Australia has summer while Canada has winter because the two countries sit in opposite hemispheres.",
  detail:
    "This annual model compresses time and treats Earth’s orbital speed as constant. The orbit is projected into an ellipse for readability. Day length uses the geometric angle to the Sun’s center, ignoring atmospheric refraction and local terrain. In this idealization it can reach zero or 24 hours near the poles.",
  quiz: [
    "When the Southern Hemisphere tilts most toward the Sun, what season does it have?",
    "Summer",
    "Winter",
    "Autumn",
  ],
  source: "https://spaceplace.nasa.gov/seasons/en/",
  parameter: ["Observer latitude", -85, 85, 45, "°"],
  points: (t) => [orbit(t), [210, 140], orbit(t)],
  draw(t, p) {
    const [x, y] = orbit(t);
    const hours = daylight(t, p);
    const n = p < 0 ? Math.abs(p) + "° S" : p + "° N";
    return (
      <>
        <ellipse
          cx="210"
          cy="140"
          rx="144"
          ry="83"
          strokeDasharray="6 6"
          opacity=".55"
        />
        <g transform="translate(210 140)">
          <circle r="41" fill={yellow} />
          {range(12).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 30})`}
              d="M47 0h9"
              strokeWidth="2"
            />
          ))}
        </g>
        {range(4).map((i) => {
          const [ex, ey] = orbit(i / 4 + 1 / 6);
          return (
            <circle
              key={i}
              cx={ex}
              cy={ey}
              r="11"
              strokeWidth="2"
              fill={paper}
              opacity=".6"
            />
          );
        })}
        <path
          d={`M${x} ${y}L210 140`}
          stroke="#a55f22"
          strokeDasharray="4 6"
          strokeWidth="2"
        />
        <g transform={`translate(${x} ${y}) rotate(-23.4)`}>
          <circle r="24" fill={blue} />
          <path
            d="M-22-10L-7-21 9-9 0 0-8 17-16 5Z"
            fill="#95dc79"
            strokeWidth="1.5"
          />
          <path d="M0-34V34" stroke="#4f475f" />
          <path d="M-22 0H22" strokeWidth="1" opacity=".7" />
        </g>
        <rect x="108" y="243" width="204" height="31" rx="15" fill={paper} />
        <text
          x="210"
          y="264"
          fill={ink}
          stroke="none"
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
        >
          {n} · {hours.toFixed(1)} h daylight
        </text>
      </>
    );
  },
};
