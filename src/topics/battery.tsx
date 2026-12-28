import { type Topic, ink, paper, yellow, red } from "./types";

const emf = 9;
const internalResistance = 5;

function readings(time: number, load: number) {
  const closed = time >= 1 / 3;
  const current = closed ? emf / (load + internalResistance) : 0;
  const lost = current * internalResistance;
  return { closed, current, lost, voltage: emf - lost };
}

export const battery: Topic = {
  id: "battery",
  title: "Battery voltage under load",
  category: "Technology",
  color: "#f7dba9",
  summary:
    "A battery can show a healthy voltage until you connect a device. Close the switch and compare the voltage at the terminals with the voltage lost inside the battery.",
  steps: [
    [
      "Measure with the switch open",
      "Chemical reactions in a battery maintain a voltage between its terminals. With the switch open, no current flows through this circuit. The meter reads 9 volts.",
      "Open switch",
    ],
    [
      "Connect a device",
      "Closing the switch lets current flow. The battery itself resists the flow a little, so some energy becomes heat inside it. The terminal voltage drops.",
      "Internal resistance",
    ],
    [
      "Change the load",
      "Reduce the device’s resistance to draw more current. The voltage drop inside the battery grows. The meter shows how much voltage is left for the device.",
      "Terminal voltage",
    ],
  ],
  stepTimes: [0.15, 0.5, 0.85],
  parameter: ["Load resistance", 5, 45, 15, "Ω"],
  fact: "A flashlight may dim with a worn battery even though a meter reads close to its usual voltage when the light is off.",
  detail:
    "The dashed box models a battery as a 9 V ideal source in series with a 5 Ω internal resistance. With the switch closed, current is 9 V divided by the sum of the load and internal resistances. The terminal voltage is 9 V minus current times 5 Ω. The meter draws no current here. Yellow dashes show conventional current and the red shading scales with internal heating, I²r. The numerical values are illustrative. Real internal resistance can vary with temperature and charge.",
  source:
    "https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage",
  quiz: [
    "Why does this battery’s terminal voltage fall when a device draws more current?",
    "More voltage drops across the internal resistance",
    "The switch creates extra charge",
    "The meter uses up the current",
  ],
  labelPositions: [
    [237, 24],
    [110, 24],
    [267, 24],
  ],
  points: () => [
    [250, 76],
    [121, 99],
    [255, 128],
  ],
  describeReading(t, load) {
    const { closed, current, lost, voltage } = readings(t, load);
    return `Switch ${closed ? "closed" : "open"}. Current ${current.toFixed(2)} amperes. Internal drop ${lost.toFixed(2)} volts. Terminal voltage ${voltage.toFixed(2)} volts.`;
  },
  draw(t, load) {
    const { closed, current, lost, voltage } = readings(t, load);
    const wire = "M53 137V99H222M279 99H355V203H53V166";
    const arm = closed ? "M222 99H279" : "M222 99L271 66";
    return (
      <>
        <rect
          x="16"
          y="69"
          width="166"
          height="154"
          rx="17"
          fill={paper}
          strokeDasharray="5 5"
          strokeWidth="2"
        />
        <path d="M194 99V148H222M288 148H307V203" strokeWidth="2" />
        <path d={wire} strokeWidth="7" />
        <path d={arm} strokeWidth="6" />
        {closed && (
          <path
            d="M53 137V99H355V203H53V166"
            strokeWidth="3.5"
            stroke={yellow}
            strokeDasharray="6 18"
            strokeDashoffset={-(t - 1 / 3) * current * 480}
          />
        )}
        <circle cx="222" cy="99" r="5" fill={paper} />
        <circle cx="279" cy="99" r="5" fill={paper} />
        <path d="M30 137H76M40 166H66" strokeWidth="6" />
        <rect x="82" y="82" width="79" height="34" rx="7" fill={paper} />
        <rect
          x="82"
          y="82"
          width="79"
          height="34"
          rx="7"
          fill={red}
          opacity={(current / 0.9) ** 2}
          stroke="none"
        />
        <path
          d="M82 99H89L95 89L106 109L117 89L128 109L139 89L150 99H161"
          strokeWidth="3"
        />
        <rect x="217" y="129" width="76" height="38" rx="8" fill={ink} />
        <rect x="328" y="124" width="54" height="54" rx="5" fill={paper} />
        <g
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
          fill={ink}
          stroke="none"
        >
          <text x="121" y="137">
            5 Ω
          </text>
          <text x="28" y="128">
            +
          </text>
          <text x="28" y="178">
            −
          </text>
          <text x="114" y="169">
            9 V source
          </text>
          <text x="355" y="156">
            {load} Ω
          </text>
          <text x="255" y="153" fill={paper}>
            {voltage.toFixed(2)} V
          </text>
          <text x="210" y="258">
            {current.toFixed(2)} A · {lost.toFixed(2)} V internal drop
          </text>
        </g>
      </>
    );
  },
};
