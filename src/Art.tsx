import { useId } from "react";
import { topics } from "./topics";
import { anchors } from "./labels";
import type { Lesson } from "./lessons";
const ink = "#1c1b21",
  white = "#fffbed",
  red = "#fc6547",
  blue = "#477cec";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Gear({
  teeth,
  angle,
  x,
  y,
  face,
  edge,
}: {
  teeth: number;
  angle: number;
  x: number;
  y: number;
  face: string;
  edge: string;
}) {
  const radius = teeth * 6;
  const points = range(teeth)
    .flatMap((i) =>
      [
        [-0.5, -13],
        [-0.32, -13],
        [-0.15, 11],
        [0.15, 11],
        [0.32, -13],
      ].map(([fraction, offset]) => {
        const a = (2 * Math.PI * (i + fraction)) / teeth;
        return [
          (radius + offset) * Math.cos(a),
          (radius + offset) * Math.sin(a),
        ].join(",");
      }),
    )
    .join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      {range(16).map((i) => (
        <polygon
          key={i}
          points={points}
          transform={`rotate(${-angle}) translate(0 ${15 - i}) rotate(${angle})`}
          fill={i === 15 ? face : edge}
          strokeWidth={i === 15 || !i ? 3 : 1.1}
          stroke={i === 15 || !i ? ink : edge}
        />
      ))}
      {range(teeth).map((i) => (
        <path
          key={i}
          transform={`rotate(${(360 * i) / teeth})`}
          d={`M${radius - 14} 0H${radius - 5}`}
          stroke="white"
          opacity=".55"
        />
      ))}
      {teeth === 16 &&
        range(6).map((i) => (
          <g key={i} transform={`rotate(${i * 60})`}>
            <circle cx="59" r="15" fill={edge} />
            <path
              d="M45 5q14-12 28 0A15 15 0 0 1 45 5Z"
              strokeWidth="2"
              fill="#ffcf45"
            />
          </g>
        ))}
      <circle r={radius * 0.36} fill={edge} />
      <circle r={radius * 0.29} fill={white} />
      <circle r={radius * 0.15} fill={ink} />
      <circle cy={-radius * 0.8} r="5" fill={red} strokeWidth="2" />
    </g>
  );
}
export function Arrow({
  x,
  y,
  angle = 0,
  length = 36,
  color = ink,
}: {
  x: number;
  y: number;
  angle?: number;
  length?: number;
  color?: string;
}) {
  return (
    <path
      stroke={color}
      transform={`translate(${x} ${y}) rotate(${angle})`}
      d={`M0 0h${length}m-8 -6 8 6-8 6`}
    />
  );
}
function scene(id: string, t: number, p: number) {
  const a = t * 2 * Math.PI;
  switch (id) {
    case "gears": {
      const angle = t * p * 72;
      return (
        <g transform="translate(212 134) rotate(-17) scale(1 .88)">
          <ellipse
            cy="36"
            rx="195"
            ry="100"
            fill="#bc7d12"
            opacity=".17"
            stroke="none"
          />
          <path
            strokeDasharray="6 7"
            strokeWidth="1.6"
            d="M-210 0H217M-56-153V155M88-119V125"
          />
          <Gear
            teeth={16}
            x={-56}
            y={0}
            angle={angle}
            face="#a990ff"
            edge="#6953c9"
          />
          <Gear
            teeth={8}
            x={88}
            y={0}
            angle={22.5 - 2 * angle}
            face={white}
            edge="#d8caa7"
          />
          <path
            d="M-172 -41Q-155-100-94-120m-12-5 12 5-7 12M165 28Q155 69 109 79m11 6-11-6 7-11"
            strokeWidth="4"
          />
        </g>
      );
    }
    case "rocket": {
      const rise = Math.max(0, p / 100 - 1) * 145 * t * t;
      return (
        <>
          <path
            fill={white}
            d="M-5 210Q18 178 43 202Q65 158 105 216Q120 196 160 225H262Q293 197 310 210Q315 176 350 191Q390 159 425 188V290H-5Z"
          />
          <path
            d="M63 87h60M314 68h54M299 85h30M73 155h32"
            stroke={white}
            strokeWidth="6"
          />
          <g transform={`translate(210 ${172 - rise})`}>
            <path
              fill="#ffa226"
              d={`M-16 32Q-28 57 0 ${45 + p * 0.24 + Math.sin(a * 22) * 6}Q28 57 16 32Z`}
            />
            <path fill="#ffe669" stroke="none" d="M-9 36L0 62 9 36" />
            <path
              fill={red}
              d="M-25-26Q-59-6-54 39L-22 15H22L54 39Q59-6 25-26Z"
            />
            <path fill="#77718a" d="M-12 15L-20 34H20L12 15Z" />
            <path fill={white} d="M0-107Q-46-66-24 18H24Q46-66 0-107Z" />
            <path fill={red} d="M0-107Q-15-94-22-73H22Q15-94 0-107Z" />
            <circle cy="-41" r="18" fill="#bbc2d6" />
            <circle cy="-41" r="12" fill={blue} />
            <path stroke="white" d="M-6-43l6-5" />
            <path fill={red} d="M-6 22L0-13 6 22 0 38Z" />
          </g>
        </>
      );
    }
    case "lungs": {
      const breath = (1 - Math.cos(a)) * 0.005 * p;
      return (
        <>
          <path
            fill="#f8ddcb"
            d="M173 8V33Q65 45 71 121L82 263H338L349 121Q355 45 247 33V8"
          />
          {[-1, 1].map((side) => (
            <g
              key={side}
              transform={`translate(210 55) scale(${side * (0.88 + 0.12 * breath)} ${0.78 + 0.22 * breath})`}
            >
              <path
                fill="#f46266"
                d="M14 44Q29-24 69 19Q113 68 108 158Q104 181 64 167L22 146Q4 134 14 44Z"
              />
              <path
                stroke="#aa3648"
                d="M28 95L77 145M78 78L90 118M61 64L73 48M61 100L45 126"
              />
              <path
                stroke="#fff1ce"
                strokeWidth="8"
                d="M0 23L59 77 76 120M37 57L38 97M58 77L82 76"
              />
            </g>
          ))}
          <rect x="199" y="15" width="22" height="65" rx="6" fill={white} />
          {range(5).map((i) => (
            <path key={i} d={`M200 ${23 + i * 11}h20`} />
          ))}
          <Arrow
            x={210}
            y={t < 0.5 ? 24 : 69}
            angle={t < 0.5 ? 90 : -90}
            color={blue}
          />
          <path
            strokeWidth="10"
            stroke="#ae3748"
            d={`M93 247 Q210 ${138 + breath * 98} 327 247`}
          />
        </>
      );
    }
    case "orbit": {
      const angle = t * 360 * Math.pow(3 / p, 1.5);
      return (
        <g transform="translate(210 140)">
          {range(33).map((i) => (
            <circle
              key={i}
              cx={((i * 73) % 408) - 204}
              cy={((i * 47) % 260) - 130}
              r={(i % 3) + 1}
              stroke="none"
              fill={white}
            />
          ))}
          <circle r={29 * p} strokeDasharray="5 7" strokeWidth="2" />
          <circle r="29" fill={blue} />
          <path
            fill="#7fda94"
            strokeWidth="1.5"
            d="M-26-12L-14-23 0-18 3-9-7-3-4 6-12 19-17 4-25-2ZM16-20L26-11 28 4 14 10 8 4 13-5 9-11Z"
          />
          <g transform={`rotate(${angle}) translate(${29 * p} 0)`}>
            <rect x="-30" y="-10" width="60" height="20" fill={blue} />
            <path strokeWidth="1.5" d="M-20-10V10M20-10V10M-30 0H30" />
            <rect x="-10" y="-15" width="20" height="30" fill={white} />
            <Arrow x={0} y={20} angle={90} />
            <Arrow
              x={-32}
              y={0}
              angle={180}
              color="#cf2736"
              length={Math.min(37, 29 * p - 62)}
            />
          </g>
        </g>
      );
    }
    case "rain":
      return (
        <>
          <g transform="translate(102 85)">
            <circle r="34" fill="#ffcc46" />
            {range(12).map((i) => (
              <path key={i} transform={`rotate(${30 * i})`} d="M44 0h10" />
            ))}
          </g>
          <path
            fill={blue}
            d="M-4 227q30-14 60 0t60 0t60 0t60 0t60 0t60 0t70 0V290H-4Z"
          />
          {range(3).map((i) => (
            <Arrow
              key={i}
              x={94 + i * 28}
              y={214 - ((t * 3 + i / 3) % 1) * 53}
              angle={-80}
              length={22}
            />
          ))}
          {range(p).map((i) => (
            <path
              key={i}
              stroke={blue}
              strokeWidth="5"
              d={`M${205 + ((i * 43) % 129)} ${119 + ((t * 3 + i * 0.38) % 1) * 98}l-4 9`}
            />
          ))}
          <path
            fill={white}
            transform={`translate(260 125) scale(${0.8 + 0.2 * Math.sin(t * Math.PI)})`}
            d="M-82 0A31 31 0 0 1-72-61A53 53 0 0 1 29-71Q70-84 75-52A27 27 0 1 1 84 0Z"
          />
        </>
      );
  }
}
export function Art({
  lesson,
  t = 0.18,
  p = lesson.parameter[3],
  active,
}: {
  lesson: Lesson;
  t?: number;
  p?: number;
  active?: number;
}) {
  const descriptionId = useId();
  const topic = topics.find((topic) => topic.id === lesson.id);
  const point =
    active === undefined
      ? null
      : (topic?.points(t, p) ?? anchors(lesson.id, t, p))[active];
  const labelPosition =
    active === undefined ? undefined : topic?.labelPositions?.[active];
  const [x, y] = labelPosition ?? [
    point && point[0] > 210 ? 77 : 343,
    point && point[1] < 130 ? 239 : 39,
  ];
  return (
    <svg
      viewBox="0 0 420 280"
      role="img"
      aria-label={lesson.title + " illustration"}
      aria-describedby={active === undefined ? undefined : descriptionId}
      stroke={ink}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="3"
      fill="none"
    >
      {active !== undefined && (
        <desc id={descriptionId}>
          {lesson.steps[active][2]} — {lesson.steps[active][1]}{" "}
          {topic?.describeReading?.(t, p)}
        </desc>
      )}
      {topic ? topic.draw(t, p) : scene(lesson.id, t, p)}
      {point && active !== undefined && (
        <g strokeWidth="2">
          <path
            d={`M${x} ${y} L${point[0]} ${point[1]}`}
            stroke="#fff"
            strokeWidth="4"
          />
          <path d={`M${x} ${y} L${point[0]} ${point[1]}`} />
          <circle cx={point[0]} cy={point[1]} r="5" fill="#fff" />
          <rect
            x={x - 68}
            y={y - 16}
            width="136"
            height="32"
            rx="16"
            fill={ink}
          />
          <text
            x={x}
            y={y + 5}
            fill="white"
            fontSize="14"
            fontWeight="bold"
            fontFamily="sans-serif"
            textAnchor="middle"
            stroke="none"
          >
            {lesson.steps[active][2]}
          </text>
        </g>
      )}
    </svg>
  );
}
