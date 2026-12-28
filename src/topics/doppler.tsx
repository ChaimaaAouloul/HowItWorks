import { type Topic, blue, red, ink, paper, yellow, range } from "./types";

const soundSpeed = 343;
const tone = 440;
const scale = 0.7;
const sourceX = (time: number, speed: number) =>
  210 + scale * speed * (time - 0.5);
const frequency = (speedTowardListener: number) =>
  Math.round((tone * soundSpeed) / (soundSpeed - speedTowardListener));

export const doppler: Topic = {
  id: "doppler",
  title: "The Doppler effect",
  category: "Physics",
  color: "#cce9f8",
  summary:
    "A passing siren can sound higher as it approaches and lower as it moves away. Compare the same tone at two listeners on opposite sides of a moving source.",
  steps: [
    [
      "Send out waves",
      "The sound source emits a steady 440 Hz tone. Each ring spreads from where the source was when that wave began.",
      "Sound source",
    ],
    [
      "Listen ahead",
      "The source moves to the right between waves. That packs the waves closer together ahead of it. More arrive each second at the listener on the right, so the pitch rises.",
      "Right listener",
    ],
    [
      "Listen behind",
      "Behind the source the waves are farther apart. Fewer arrive each second at the left listener. Set the speed to zero to see the same frequency on both sides.",
      "Left listener",
    ],
  ],
  fact: "The sound still travels through still air at the same speed on both sides. The different wave spacing changes the pitch each listener perceives.",
  detail:
    "For a stationary listener and a source moving directly toward them, the received frequency is the emitted frequency times c/(c − v). Here c is 343 m/s in still air and v is the source speed toward the listener. For the listener behind, use c/(c + v). The slow-motion view shows one second of motion, drawing every 44th wavefront for clarity. Frequencies are rounded to the nearest hertz.",
  quiz: [
    "Which listener receives more wave crests each second when the source moves right?",
    "The listener on the right",
    "The listener on the left",
    "Both receive the same number",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms",
  parameter: ["Source speed", 0, 100, 50, "m/s"],
  describeReading: (_, speed) =>
    `The left listener receives ${frequency(-speed)} hertz and the right listener receives ${frequency(speed)} hertz.`,
  labelPositions: [
    [210, 26],
    [322, 26],
    [98, 26],
  ],
  points: (t, speed) => [
    [sourceX(t, speed), 135],
    [375, 135],
    [45, 135],
  ],
  draw(t, speed) {
    const x = sourceX(t, speed);
    return (
      <>
        <svg
          x="10"
          y="49"
          width="400"
          height="167"
          viewBox="10 49 400 167"
          overflow="hidden"
        >
          <rect
            x="10"
            y="49"
            width="400"
            height="167"
            fill={paper}
            stroke="none"
          />
          {range(14).map((i) => {
            const emitted = (Math.floor(t * 10) - i) / 10;
            return (
              <circle
                key={i}
                cx={sourceX(emitted, speed)}
                cy="135"
                r={(t - emitted) * soundSpeed * scale}
                stroke={blue}
                strokeWidth="2"
              />
            );
          })}
          <g transform={`translate(${x} 135)`}>
            <circle r="15" fill={yellow} />
            <path d="M-6 -4H-3L4 -9V9L-3 4H-6Z" fill={ink} strokeWidth="1" />
            {speed > 0 && (
              <path
                d={`M-12 -27h${12 + speed * 0.35}m-5 -5l5 5 -5 5`}
                stroke={red}
              />
            )}
          </g>
          {[45, 375].map((cx) => (
            <g key={cx} transform={`translate(${cx} 135)`}>
              <path d="M-13 27V18Q-13 10 0 10Q13 10 13 18V27Z" fill={red} />
              <circle r="10" fill={paper} />
              <path d="M-13 3V-3A13 13 0 0 1 13 -3V3" strokeWidth="4" />
            </g>
          ))}
        </svg>
        <g
          fontSize="15"
          textAnchor="middle"
          stroke="none"
          fill={ink}
          fontWeight="bold"
        >
          <text x="69" y="247">
            Left · {frequency(-speed)} Hz
          </text>
          <text x="210" y="247">
            Tone · {tone} Hz
          </text>
          <text x="351" y="247">
            Right · {frequency(speed)} Hz
          </text>
        </g>
      </>
    );
  },
};
