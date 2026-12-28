import { type Topic, ink, paper } from "./types";

const stormSeconds = 600;
const cycleSeconds = 1200;
const capacity = 9000;
const drainRate = 20;
const floor = 217;
const spillway = 108;

function storage(t: number, peakFlow: number) {
  const elapsed = t * cycleSeconds;
  const rainTime = Math.min(stormSeconds, elapsed);
  const potentialStorage = Math.max(0, peakFlow - drainRate) * rainTime;
  const held = Math.max(
    0,
    Math.min(potentialStorage, capacity) - drainRate * (elapsed - rainTime),
  );
  const overflowed = Math.max(0, potentialStorage - capacity);
  const inflow = elapsed < stormSeconds ? peakFlow : 0;
  const outlet = held > 0 ? drainRate : Math.min(inflow, drainRate);
  const overflow = held === capacity ? Math.max(0, inflow - outlet) : 0;
  return { held, outlet, inflow, overflow, overflowed };
}

export const detention: Topic = {
  id: "detention",
  title: "Stormwater detention basins",
  category: "Infrastructure",
  color: "#d9e5c0",
  summary:
    "A detention basin stores runoff during a storm and releases it through a smaller outlet. Adjust how much water arrives and see when the basin needs its overflow route.",
  steps: [
    [
      "Catch runoff",
      "Runoff from roofs and pavement arrives through the inlet. When more water arrives than can leave through the outlet, the water level rises.",
      "Stormwater inlet",
    ],
    [
      "Reach the spillway",
      "The basin can hold a limited volume. When the water reaches the overflow opening, extra flow can take a separate route. Try the highest inflow to see water take a second path.",
      "Overflow route",
    ],
    [
      "Empty after the storm",
      "The inlet stops after ten minutes. Stored water keeps leaving through the small outlet until the basin empties. That delay spreads the discharge over more time.",
      "Controlled outlet",
    ],
  ],
  stepTimes: [0.17, 0.46, 0.7],
  parameter: ["Storm inflow", 10, 50, 40, "L/s"],
  fact: "Detention basins can look like dry grassy depressions between storms. Their storage is only needed when runoff arrives faster than the outlet can handle it.",
  detail:
    "Water stored equals water received minus water discharged. The model uses a rectangular basin with a 9,000 L capacity and an idealized outlet limited to 20 L/s. Excess inflow over the capacity leaves by the spillway immediately. The inlet is constant for ten minutes and then shuts off. One loop covers twenty minutes. Real outlet flow depends on water depth and geometry, and real basins have limits on overflow capacity. The diagram omits infiltration.",
  source:
    "https://fortress.wa.gov/ecy/ezshare/wq/SWMMs/2024SWMMWW/Content/Topics/Shared/RTandFC_BMPs/DetentionBMPs/BMP_D1W_F610E.htm",
  quiz: [
    "Why does water keep leaving after the storm stops?",
    "The outlet is still releasing water stored in the basin",
    "The spillway pumps water back uphill",
    "The basin can only begin filling when the sun comes out",
  ],
  labelPositions: [
    [100, 24],
    [307, 24],
    [300, 24],
  ],
  points: () => [
    [149, 117],
    [298, spillway],
    [298, floor - 6],
  ],
  describeReading(t, peakFlow) {
    const { held, inflow, outlet, overflow, overflowed } = storage(t, peakFlow);
    return `Stored ${Math.round(held)} liters. Inflow ${inflow}, outlet ${outlet}, overflow ${overflow} liters per second. Total overflow ${Math.round(overflowed)} liters.`;
  },
  draw(t, peakFlow) {
    const { held, inflow, outlet, overflow } = storage(t, peakFlow);
    const surface = floor - 4 - ((floor - 4 - spillway) * held) / capacity;
    const water = "#207ec1";
    const flow = [
      ["M16 72H149V153", inflow],
      [`M298 ${spillway}h28l56 58h22`, overflow],
      [`M298 ${floor - 6}H404`, outlet],
    ] as const;
    return (
      <>
        <path d={`M95 83h27v${floor - 83}h176V83h24`} strokeWidth="7" />
        {held > 0 && (
          <rect
            x="126"
            y={surface}
            width="168"
            height={floor - 4 - surface}
            fill={water}
            stroke="none"
          />
        )}
        <path d={`M128 ${spillway}H293`} strokeDasharray="4 7" opacity="0.54" />
        {flow.map(([path, rate]) => (
          <g key={path}>
            <path d={path} strokeWidth="13" />
            <path d={path} stroke={paper} strokeWidth="8" />
            {rate > 0 && (
              <path
                d={path}
                stroke={water}
                strokeWidth={Math.min(7, 2 + rate / 10)}
                strokeDasharray="7 8"
                strokeDashoffset={-t * 600}
              />
            )}
          </g>
        ))}
        <rect
          x="28"
          y="241"
          width="364"
          height="34"
          rx="17"
          fill={paper}
          strokeWidth="2"
        />
        <text
          x="210"
          y="263"
          textAnchor="middle"
          fontSize="15"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          {Math.round(held).toLocaleString("en-US")} L stored · {outlet} L/s
          outlet · {overflow} L/s overflow
        </text>
      </>
    );
  },
};
