import { type Topic, blue, red, ink, paper, yellow } from "./types";

const objective = 75;
const focalLength = 180;
const focus = objective + focalLength;
const axis = 140;
const tilt = 0.05;

function lens(x: number, radius: number) {
  return (
    <path
      transform={`translate(${x} ${axis})`}
      d={`M0 ${-radius} Q25 0 0 ${radius} Q-25 0 0 ${-radius}Z`}
      fill={paper}
      fillOpacity=".8"
    />
  );
}

export const telescope: Topic = {
  id: "telescope",
  title: "Refracting telescopes",
  category: "Physics",
  color: "#c8baff",
  summary:
    "Two lenses make a distant object look bigger. Follow light from two points on the Moon and change the eyepiece to see how far the beams spread apart.",
  steps: [
    [
      "Gather light",
      "Each color traces light from one distant point. The rays of each color arrive almost parallel. The large front lens bends them inward.",
      "Objective lens",
    ],
    [
      "Form a tiny image",
      "Each bundle meets at its own point on the dotted line. Together these points form a small, upside-down image inside the telescope.",
      "Focal plane",
    ],
    [
      "Widen the angle",
      "The eyepiece sends each bundle out in parallel again. Shorten its focal length and the angle between the two colors grows. The Moon looks larger.",
      "Eyepiece",
    ],
  ],
  fact: "Swap a 60 mm eyepiece for a 20 mm one on this telescope and the Moon looks three times as wide as before.",
  detail:
    "This Keplerian telescope uses two converging thin lenses. For a relaxed eye, the lens spacing is the sum of their focal lengths. The slider moves the eyepiece to keep the image in focus. At small angles the angular magnification is −180 mm divided by the eyepiece focal length. The minus sign indicates inversion. Colors distinguish paths, and the diagram exaggerates lens thickness.",
  quiz: [
    "Which eyepiece gives the greatest magnification with the same objective?",
    "20 mm",
    "40 mm",
    "60 mm",
  ],
  source:
    "https://assets.science.nasa.gov/content/dam/science/hpd/heat/space-math/10Page41.pdf",
  parameter: ["Eyepiece focal length", 20, 60, 45, "mm"],
  points: (_, f) => [
    [objective, 194],
    [focus, axis],
    [focus + f, 167],
  ],
  draw(t, f) {
    const eye = focus + f;
    const power = focalLength / f;
    return (
      <>
        <path d="M14 140H406" strokeDasharray="7 7" strokeWidth="1" />
        <path d="M255 82V198" strokeDasharray="3 6" strokeWidth="2" />
        {lens(objective, 70)}
        {lens(eye, 40)}
        {[-tilt, tilt].map((slope) => {
          const image = axis + slope * focalLength;
          return [-44, 44].map((height) => {
            const entry = axis + height;
            const exit = image + (image - entry) / power;
            const end = exit - slope * power * (405 - eye);
            const path = `M15 ${entry - slope * 60} L75 ${entry} L${eye} ${exit} L405 ${end}`;
            return (
              <g key={path} stroke={slope > 0 ? blue : red}>
                <path d={path} strokeWidth="2" />
                <path
                  d={path}
                  pathLength="100"
                  strokeWidth="5"
                  strokeDasharray="3 22"
                  strokeDashoffset={-100 * t}
                />
              </g>
            );
          });
        })}
        <g
          stroke="none"
          fill={ink}
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="75" y="241">
            180 mm
          </text>
          <rect x="242" y="220" width="150" height="32" rx="16" fill={yellow} />
          <text x="317" y="242">
            {f} mm · {power.toFixed(1)}×
          </text>
        </g>
      </>
    );
  },
};
