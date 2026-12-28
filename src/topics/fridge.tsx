import { type Topic, blue, ink, paper, red, yellow } from "./types";

const evaporator =
  "M116 184H70Q57 184 57 171V154Q57 141 70 141H171Q184 141 184 128V121Q184 108 171 108H70Q57 108 57 95V85Q57 72 70 72H244";
const condenser =
  "M287 72H345Q360 72 360 87V89Q360 103 345 103H319Q306 103 306 116V130Q306 143 319 143H345Q360 143 360 158V169Q360 184 345 184H116";

export const fridge: Topic = {
  id: "fridge",
  title: "Refrigerators",
  category: "Machines",
  color: "#bee4ed",
  summary:
    "A refrigerator moves heat from the cabinet into the room. Follow the refrigerant as it boils, gets compressed, condenses and expands.",
  steps: [
    [
      "Absorb heat inside",
      "Cold, low-pressure refrigerant absorbs heat from the cabinet air as it boils in the evaporator coil. It leaves the coil as a gas.",
      "Evaporator",
    ],
    [
      "Compress the gas",
      "The motor powers a compressor. Squeezing the gas raises its pressure and temperature until it is hotter than the room air.",
      "Compressor",
    ],
    [
      "Release heat outside",
      "The hot refrigerant releases heat to the room along the condenser coil. As the refrigerant cools at high pressure, it condenses to a liquid.",
      "Condenser",
    ],
    [
      "Drop the pressure",
      "Liquid passes through a narrow restriction. Its pressure drops and some of the liquid flashes into vapor. The colder mixture flows back into the evaporator.",
      "Expansion valve",
    ],
  ],
  fact: "The condenser releases both the heat removed from the cabinet and the energy supplied as work. That is why the back or sides of a running fridge can feel warm.",
  detail:
    "In the steady-cycle energy budget shown here, the refrigerant returns to its starting state. Heat released equals heat removed plus compressor work, set to 1 kJ in each example. The setting compares hypothetical energy budgets. It does not predict performance from a thermostat setting, and the diagram omits heat leaks, fans and temperature changes along the coils.",
  quiz: [
    "If the refrigerator removes 3 kJ from the cabinet using 1 kJ of work, how much heat goes into the room?",
    "4 kJ",
    "2 kJ",
    "3 kJ",
  ],
  source:
    "https://openstax.org/books/college-physics-2e/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators",
  parameter: ["Heat removed", 1, 5, 3, "kJ"],
  labelPositions: [
    [313, 209],
    [313, 209],
    [313, 209],
    [313, 209],
  ],
  points: () => [
    [166, 109],
    [265, 72],
    [307, 128],
    [116, 184],
  ],
  draw(t, removed) {
    const released = removed + 1;
    return (
      <>
        <rect x="24" y="45" width="204" height="164" rx="16" fill={paper} />
        <rect
          x="33"
          y="54"
          width="186"
          height="146"
          rx="10"
          fill="#dcecfb"
          strokeWidth="1.5"
        />
        <g
          fill={ink}
          stroke="none"
          fontSize="15"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x="126" y="32">
            Inside the cabinet
          </text>
          <text x="319" y="32">
            Room air
          </text>
        </g>
        <g strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
          <path d={evaporator} />
          <path d={condenser} />
        </g>
        <g strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d={evaporator} stroke={blue} />
          <path d={condenser} stroke={red} />
        </g>
        <g
          stroke={paper}
          strokeWidth="2.5"
          strokeDasharray="5 16"
          strokeDashoffset={-210 * t}
          strokeLinecap="round"
        >
          <path d={evaporator} />
          <path d={condenser} />
        </g>
        <circle cx="265" cy="72" r="23" fill={yellow} />
        <path
          d="M254 66L261 72L254 78M265 66L272 72L265 78"
          strokeWidth="2.5"
        />
        <path
          d="M105 176L127 192V176L105 192Z"
          fill={yellow}
          strokeLinejoin="round"
        />
        <g strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M95 94V78M89 84L95 78L101 84M138 94V78M132 84L138 78L144 84"
            stroke={blue}
          />
          <path
            d="M370 103H397M391 97L397 103L391 109M370 149H397M391 143L397 149L391 155"
            stroke={red}
          />
          <path d="M265 118V98M259 104L265 98L271 104" />
        </g>
        <text
          x="265"
          y="136"
          textAnchor="middle"
          fontSize="14"
          fill={ink}
          stroke="none"
        >
          Work
        </text>
        <rect x="24" y="228" width="372" height="37" rx="10" fill={paper} />
        <text
          x="210"
          y="251"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          stroke="none"
          fill={ink}
        >
          {removed} kJ removed + 1 kJ work = {released} kJ released
        </text>
      </>
    );
  },
};
