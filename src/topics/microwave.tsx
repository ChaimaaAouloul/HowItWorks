import { type Topic, ink, paper, blue, red, yellow, range } from "./types";

const duration = 60;
const waterMass = 0.25;
const specificHeat = 4180;

function heating(time: number, watts: number) {
  const seconds = time * duration;
  const energy = watts * seconds;
  const temperature = 20 + energy / (waterMass * specificHeat);
  return { seconds, energy, temperature };
}

export const microwave: Topic = {
  id: "microwave",
  title: "Microwave ovens",
  category: "Everyday objects",
  color: "#e9e0ff",
  summary:
    "A microwave oven sends electromagnetic waves into food. Look inside a cup of water to see how a changing electric field transfers energy to the water.",
  steps: [
    [
      "Send in microwaves",
      "A device called a magnetron generates microwaves. The metal walls reflect them. The dotted path shows one way energy can reach the cup.",
      "Magnetron",
    ],
    [
      "Turn the molecules",
      "Water molecules have a slightly positive side and a slightly negative side. The electric field keeps reversing, tugging the molecules around. The enlarged view shows one molecule lagging behind the field arrow.",
      "Water molecule",
    ],
    [
      "Warm the water",
      "Interactions with neighboring molecules spread this energy into random molecular motion. Increase the power absorbed by the water and watch its temperature rise faster.",
      "Warming water",
    ],
  ],
  stepTimes: [0.12, 0.5, 0.98],
  parameter: ["Absorbed power", 100, 800, 500, "W"],
  fact: "In a thick meal, heat can spread into the center by conduction from warmer outer layers. This is one reason food can keep warming in some places after the oven stops.",
  detail:
    "This model heats 250 g of well-mixed water from 20 °C for one minute. Temperature rise equals absorbed power times elapsed time divided by mass and specific heat capacity (about 4,180 J/kg per °C). The power setting here measures energy absorbed per second, which differs from the oven’s electrical input. Heat losses, evaporation, the cup and uneven heating are omitted. The molecule and wave paths are schematic and greatly slowed. Real molecules move randomly as well as responding to the field.",
  source:
    "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens",
  quiz: [
    "What happens if the water absorbs twice as much power for the same time in this model?",
    "The temperature rise doubles",
    "The temperature rise halves",
    "The temperature stays the same",
  ],
  labelPositions: [
    [322, 24],
    [209, 24],
    [94, 24],
  ],
  points: () => [
    [353, 111],
    [246, 168],
    [100, 179],
  ],
  describeReading(t, power) {
    const { seconds, energy, temperature } = heating(t, power);
    return `After ${seconds.toFixed(1)} seconds the water has absorbed ${Math.round(energy)} joules and reached ${temperature.toFixed(1)} degrees Celsius.`;
  },
  draw(t, power) {
    const { seconds, energy, temperature } = heating(t, power);
    const phase = 10 * Math.PI * t;
    const field = 28 * Math.cos(phase) * Math.sqrt(power / 800);
    const orientation = 90 - 78 * Math.cos(phase - 0.48);
    return (
      <>
        <rect x="23" y="51" width="374" height="181" rx="18" fill="#8982a6" />
        <rect x="36" y="66" width="280" height="150" rx="8" fill="#32344c" />
        <rect x="328" y="79" width="54" height="64" rx="5" fill={paper} />
        {range(5).map((i) => (
          <path key={i} d={`M337 ${92 + 9 * i}h36`} strokeWidth="3" />
        ))}
        <path d="M316 108h12v18h-12" fill={yellow} />
        <path
          d="M316 117L236 67L96 154"
          stroke={yellow}
          strokeWidth="4"
          fill="none"
          strokeDasharray="6 10"
          strokeDashoffset={-t * 320}
        />
        <path
          d="M146 150h13q21 0 9 22l-21 13"
          stroke={paper}
          strokeWidth="6"
          fill="none"
        />
        <path d="M56 130H150L143 208H63Z" fill="#deeaff" stroke={paper} />
        <path d="M61 150H145L140 205H66Z" fill="#71c5fb" stroke="none" />
        <path
          d="M61 150H145L140 205H66Z"
          fill={red}
          opacity={(temperature - 20) / 46}
          stroke="none"
        />
        <path
          d="M119 177L210 145M119 177L210 198"
          stroke={paper}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <circle cx="246" cy="166" r="46" fill="#cee9ff" stroke={paper} />
        {Math.abs(field) > 3 && (
          <path
            d={`M${-Math.abs(field)} 0h${2 * Math.abs(field)}m-5-4 5 4-5 4`}
            transform={`translate(246 139) scale(${Math.sign(field)} 1)`}
            stroke={blue}
            strokeWidth="3"
            fill="none"
          />
        )}
        <g
          transform={`translate(246 168) rotate(${orientation})`}
          data-dipole=""
        >
          {[-52, 52].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M0 0H22" strokeWidth="5" />
              <circle cx="22" r="7" fill={paper} strokeWidth="1.5" />
            </g>
          ))}
          <circle r="12" fill={red} strokeWidth="1.5" />
        </g>
        <rect x="348" y="157" width="14" height="56" rx="7" fill={paper} />
        <path
          d={`M355 208v${(-energy / 48000) * 46}`}
          stroke="#bc3728"
          strokeWidth="7"
        />
        <circle cx="355" cy="207" r="9" fill="#bc3728" strokeWidth="1.5" />
        <text
          x="210"
          y="259"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
          stroke="none"
          fill={ink}
        >
          {seconds.toFixed(1)} s · {(energy / 1000).toFixed(1)} kJ ·{" "}
          {temperature.toFixed(1)} °C
        </text>
      </>
    );
  },
};
