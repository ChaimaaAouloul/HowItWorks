import { type Topic, blue, ink, range } from "./types";

const inlet = 58;
const outlet = 340;
const surface = 76;
const floor = 212;
const depth = 2;
const basinLength = 10;
const sinkingSpeed = 0.015;
const heights = [0.25, 0.55, 0.85, 1.15, 1.45, 1.75];
const travelTime = (speed: number) => (100 * basinLength) / speed;

function route(height: number, speed: number) {
  const fallDistance = sinkingSpeed * travelTime(speed);
  const settleAt = height / fallDistance;
  const x = inlet + (outlet - inlet) * Math.min(settleAt, 1);
  const remainingHeight = Math.max(0, height - fallDistance);
  const y = floor - ((floor - surface) * remainingHeight) / depth;
  return { settleAt, x, y };
}

export const settling: Topic = {
  id: "settling",
  title: "Wastewater settling tanks",
  category: "Infrastructure",
  color: "#d5eee9",
  summary:
    "A settling tank gives solid particles time to sink while used water flows onward. Change the flow speed to see which particles reach the bottom before the outlet.",
  steps: [
    [
      "Enter the main basin",
      "After screens catch large objects, the water enters a wide basin. In this side view, the six sample particles start at different heights above the floor.",
      "Inlet",
    ],
    [
      "Let particles sink",
      "The water moves across the tank while gravity pulls the particles down through it. At the floor they settle into a layer called sludge, which the plant removes.",
      "Settled solids",
    ],
    [
      "Collect the water for further treatment",
      "Water overflows at the outlet. Particles still suspended here continue with it. Slowing the flow gives those particles more time to sink.",
      "Outlet weir",
    ],
  ],
  stepTimes: [0.08, 0.62, 0.98],
  parameter: ["Water speed", 5, 25, 12, "cm/s"],
  fact: "Primary settling removes some suspended solids. Wastewater commonly goes on to biological treatment, where microorganisms help break down organic matter.",
  detail:
    "The idealized rectangular basin is 10 meters long and 2 meters deep. Each example particle sinks at a constant 1.5 cm/s. Its settling time is its starting height divided by that speed. It reaches the floor if that time is no longer than the water’s travel time across the basin. Animation time is normalized to one transit. The calculation ends just before water turns upward to cross the outlet weir. The arrows show flow direction. Real clarifiers have a range of particle sizes, flow speeds and settling behavior. The model does not show floating scum or a scraper.",
  source:
    "https://www.epa.gov/sites/default/files/2015-09/documents/primer.pdf",
  quiz: [
    "Why can slower flow help a particle settle?",
    "It has more time to sink before it reaches the outlet",
    "Gravity becomes stronger",
    "The particle starts to float",
  ],
  labelPositions: [
    [75, 27],
    [195, 27],
    [329, 27],
  ],
  points: () => [
    [58, 150],
    [146, floor + 2],
    [366, surface + 8],
  ],
  describeReading(_, speed) {
    const captured = heights.filter(
      (height) => route(height, speed).settleAt <= 1,
    ).length;
    return `Water crosses the basin in about ${Math.round(travelTime(speed))} seconds. ${captured} of the six sample particles settle before the outlet.`;
  },
  draw(t, speed) {
    const particles = heights.map((height) => route(height, speed));
    const captured = particles.filter(
      (particle) => particle.settleAt <= 1,
    ).length;
    return (
      <>
        <path
          d="M6 130H47V76H413V103H366V217H47V158H6Z"
          fill="#99d7ed"
          stroke="none"
        />
        <path
          d="M6 130H47V61M6 158H47V217H366V103H413M366 103V84"
          strokeWidth="4"
        />
        <path d="M48 76H347" stroke={blue} strokeWidth="2" />
        <path
          d="M53 216Q100 207 133 215Q172 207 214 216H361Z"
          fill="#8f6549"
          stroke="none"
        />
        <g stroke="#3c778c" strokeWidth="2" opacity=".65">
          {range(4).map((i) => {
            const x = 61 + 278 * ((t + i / 4) % 1);
            return <path key={i} d={`M${x} 96h16m-5-4 5 4-5 4`} />;
          })}
          <path d="M375 89h26l-6 -4m6 4-6 4" />
        </g>
        {particles.map(({ settleAt, x, y }, i) => {
          const progress = Math.min(1, t / settleAt);
          const startY = floor - ((floor - surface) * heights[i]) / depth;
          const particleX = inlet + (outlet - inlet) * Math.min(t, settleAt);
          const particleY = startY + (floor - startY) * progress;
          return (
            <g key={i}>
              <path
                d={`M${inlet} ${startY}L${x} ${y}`}
                stroke="#9c7352"
                strokeDasharray="3 4"
                opacity=".6"
              />
              <circle
                data-solid={settleAt <= t ? "settled" : "suspended"}
                cx={particleX}
                cy={particleY}
                r="4"
                fill="#985026"
                strokeWidth="1.2"
              />
            </g>
          );
        })}
        <g
          fill={ink}
          fontSize="14"
          fontWeight="bold"
          textAnchor="middle"
          stroke="none"
        >
          <text x="115" y="254">
            {Math.round(travelTime(speed))} s to cross
          </text>
          <text x="301" y="254">
            {captured} of 6 settle by outlet
          </text>
        </g>
      </>
    );
  },
};
