import { type Topic, ink, yellow, paper, range } from "./types";
const moonX = (t: number) => 30 + t * 360;
export const eclipse: Topic = {
  id: "eclipse",
  title: "Solar eclipses",
  category: "Space",
  color: "#bcaeff",
  summary:
    "The Moon can line up with the Sun and hide it. Change the Moon’s apparent size to see a ring or a total eclipse.",
  steps: [
    [
      "First contact",
      "From a viewpoint on Earth, the Moon appears to move across the bright face of the Sun. The first overlap begins a partial phase.",
      "Sun",
    ],
    [
      "Alignment",
      "At the middle of this central crossing, a larger-looking Moon covers the Sun. A smaller-looking Moon leaves a bright ring called an annulus.",
      "Moon",
    ],
    [
      "Last contact",
      "The Moon uncovers the bright disk. The remaining overlap shrinks to zero as the eclipse ends.",
      "Solar disk",
    ],
  ],
  fact: "The Sun is about 400 times wider than the Moon, but it is also roughly 400 times farther from Earth. They look nearly the same size in the sky.",
  detail:
    "The slider sets the ratio of the two angular diameters. This model shows a central crossing at constant apparent speed. Most new moons pass above or below the Sun because the Moon’s orbit is tilted. The rays around the disk are illustrative. Use proper solar viewing protection to observe the Sun.",
  quiz: [
    "What do you see at perfect alignment if the Moon looks smaller than the Sun?",
    "A bright ring",
    "A total solar eclipse",
    "A lunar eclipse",
  ],
  source: "https://science.nasa.gov/eclipses/types/",
  parameter: ["Apparent Moon diameter", 85, 115, 105, "% of Sun"],
  points: (t) => [
    [245, 119],
    [moonX(t), 140],
    [176, 136],
  ],
  draw(t, p) {
    const x = moonX(t),
      r = p * 0.73;
    const total = Math.abs(x - 210) + 73 <= r;
    const ring = Math.abs(x - 210) + r < 73;
    const phase = total
      ? "Total"
      : ring
        ? "Annular"
        : Math.abs(x - 210) < r + 73
          ? "Partial"
          : "No overlap";
    return (
      <>
        <rect
          width="420"
          height="280"
          fill={ink}
          opacity={0.14 + 0.74 * Math.max(0, 1 - Math.abs(210 - x) / 140)}
          stroke="none"
        />
        <g transform="translate(210 140)">
          {range(36).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 10})`}
              d={`M80 0h${i % 2 ? 9 : 25}`}
              stroke={total ? paper : yellow}
              opacity=".76"
            />
          ))}
          <circle r="73" fill={yellow} stroke="#fff6ca" strokeWidth="2" />
        </g>
        <circle cx={x} cy="140" r={r} fill={ink} stroke="none" />
        <rect x="149" y="247" width="122" height="26" rx="13" fill={paper} />
        <text
          x="210"
          y="265"
          textAnchor="middle"
          fontSize="14"
          fill={ink}
          stroke="none"
        >
          {phase}
        </text>
      </>
    );
  },
};
