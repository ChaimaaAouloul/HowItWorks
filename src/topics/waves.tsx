import { type Topic, range, paper, red, blue, yellow } from "./types";
const height = (x: number, t: number, p: number) =>
  140 - 55 * Math.sin(2 * Math.PI * (x / 150 - p * t));
export const waves: Topic = {
  id: "waves",
  title: "Traveling waves",
  category: "Physics",
  color: "#ffbe8a",
  summary:
    "Watch a pulse of motion travel along a rope. The rope moves up and down while the wave travels sideways.",
  steps: [
    [
      "Shake the rope",
      "A repeating motion starts a wave. Follow the left end of the rope as it rises and falls.",
      "Driver",
    ],
    [
      "Follow one bead",
      "The red bead moves vertically. Each neighboring bead follows a little later, so the pattern moves right.",
      "Rope segment",
    ],
    [
      "Measure the repeat",
      "The distance between two peaks is one wavelength. Count how many waves pass the center in a loop.",
      "Wavelength",
    ],
  ],
  fact: "In a stadium wave the people stay in their seats while the pattern travels around the arena.",
  detail:
    "This ideal transverse wave ignores damping and reflections. Its speed equals frequency times wavelength. The spacing stays fixed here, so more cycles per loop also means a higher wave speed. On a real rope that would require a change in tension or mass per unit length.",
  quiz: [
    "How does the red bead move?",
    "Up and down",
    "Only to the right",
    "In a circle",
  ],
  source:
    "https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves",
  parameter: ["Cycles per loop", 1, 6, 2, "cycles"],
  points: (t, p) => [
    [30, height(30, t, p)],
    [210, height(210, t, p)],
    [210, 220],
  ],
  draw: (t, p) => (
    <>
      <rect x="16" y="63" width="28" height="154" rx="14" fill={paper} />
      <path d="M30 140H398" strokeDasharray="5 7" opacity=".45" />
      <polyline
        points={range(121)
          .map((i) => [30 + i * 3, height(30 + i * 3, t, p)].join(","))
          .join(" ")}
        strokeWidth="7"
      />
      {range(25).map((i) => (
        <circle
          key={i}
          cx={30 + i * 15}
          cy={height(30 + i * 15, t, p)}
          r={i === 12 || i === 0 ? 11 : 5}
          fill={i === 12 ? red : i === 0 ? yellow : paper}
        />
      ))}
      <path
        d="M135 212v16m0-8h150m0-8v16M162 54h92l-10-8m10 8-10 8"
        stroke={blue}
        strokeWidth="4"
      />
    </>
  ),
};
