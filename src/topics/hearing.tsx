import {
  type Topic,
  type Point,
  range,
  blue,
  ink,
  paper,
  red,
  yellow,
} from "./types";

function spiral(fraction: number): Point {
  const angle = Math.PI * (1 + 4 * fraction);
  const radius = 75 - 65 * fraction;
  return [320 + radius * Math.cos(angle), 139 + radius * Math.sin(angle)];
}
const duct =
  "M" +
  range(121)
    .map((i) => spiral(i / 120).join(" "))
    .join("L");
const peak = (pitch: number) => spiral(0.94 - 0.14 * pitch);
const movement = (time: number, pitch: number) =>
  Math.sin(2 * Math.PI * pitch * time);

export const hearing: Topic = {
  id: "hearing",
  title: "Hearing",
  category: "Human body",
  color: "#fcd2cc",
  summary:
    "How does a vibration in air become a signal in your brain? Follow a sound through the ear, then change the pitch.",
  steps: [
    [
      "Shake the eardrum",
      "Sound travels down the ear canal. Air particles move back and forth, creating pressure changes that make the eardrum vibrate.",
      "Eardrum",
    ],
    [
      "Pass on the vibration",
      "Three tiny bones called the hammer, anvil and stirrup carry the motion across the middle ear. The stirrup pushes on a window into the inner ear.",
      "Middle ear bones",
    ],
    [
      "Sense the pitch",
      "Fluid motion moves a membrane inside the coiled cochlea. Higher tones peak near the entrance, lower ones farther along. The yellow marker shows where hair cells respond strongly.",
      "Cochlea",
    ],
  ],
  fact: "When you hear a flute and a bass playing different notes, the vibrations peak at different places along a membrane in each inner ear.",
  detail:
    "Bending bundles on sensory hair cells changes their electrical activity. This affects signaling to auditory nerve fibers, which carry impulses toward the brain. This slow-motion schematic exaggerates motion and simplifies the bones. The slider sets cycles per animation loop. The marker shows the general order of pitch sensitivity along the coil, without a calibrated frequency scale.",
  quiz: [
    "Where do higher tones produce the strongest response?",
    "Near the cochlea entrance",
    "At the far end of the coil",
    "In the ear canal only",
  ],
  source: "https://www.nidcd.nih.gov/health/how-do-we-hear",
  parameter: ["Pitch", 1, 6, 3, "cycles per loop"],
  points(t, p) {
    return [[132 + 6 * movement(t, p), 140], [191, 107], peak(p)];
  },
  draw(t, p) {
    const displacement = 6 * movement(t, p);
    const [x, y] = peak(p);
    const bones = `M${132 + displacement} 140L163 96L${190 + displacement / 2} 110L${209 + displacement / 2} 139H${239 + displacement / 2}`;
    return (
      <>
        <path d="M19 84Q53 113 124 98L148 184Q72 167 19 197" fill={paper} />
        {range(10).map((i) => {
          const offset = 6 * movement(t + (9 - i) / 38, p);
          return (
            <g key={i} transform={`translate(${29 + 10 * i + offset} 140)`}>
              {range(3).map((j) => (
                <circle
                  key={j}
                  cy={(j - 1) * 14}
                  r="3"
                  fill={blue}
                  stroke="none"
                />
              ))}
            </g>
          );
        })}
        <path
          d={`M124 98Q${128 + displacement * 2} 140 148 184`}
          stroke={red}
          strokeWidth="9"
        />
        <path d={bones} strokeWidth="10" />
        <path d={bones} stroke={paper} strokeWidth="5" />
        <circle cx="163" cy="96" r="10" fill={paper} />
        <circle cx={190 + displacement / 2} cy="110" r="9" fill={paper} />
        <path d={duct} strokeWidth="25" />
        <path d={duct} strokeWidth="19" stroke={blue} />
        <path
          d={duct}
          strokeWidth="3"
          strokeDasharray="3 17"
          strokeDashoffset={-20 * p * t}
          stroke={paper}
        />
        <path
          d="M-11 -9V9L4 0Z"
          transform={`translate(${226 + displacement / 2} 139)`}
          fill={paper}
        />
        <circle
          cx={x}
          cy={y}
          r={11 + displacement / 2}
          fill={yellow}
          stroke={ink}
        />
      </>
    );
  },
};
