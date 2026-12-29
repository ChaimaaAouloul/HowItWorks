import { type Topic, ink, paper, range, blue, yellow } from "./types";

const columns = 4;
const rows = 3;
const pitch = 62;
const grid = range(columns * rows).map((index) => {
  const column = index % columns;
  const row = Math.floor(index / columns);
  return {
    row,
    column,
    value: index + 1,
    x: 53 + column * pitch,
    y: 87 + row * pitch,
    size: pitch,
    label: `Row ${row + 1}, column ${column + 1}`,
  };
});

function scan(t: number, selected: number) {
  const touch = grid[selected - 1];
  const row = Math.floor(t * (rows + 1));
  const complete = row === rows;
  const detected = row >= touch.row;
  return { touch, row, complete, detected };
}

export const touchscreen: Topic = {
  id: "touchscreen",
  title: "Capacitive touchscreens",
  category: "Technology",
  color: "#c6e8de",
  summary:
    "Tap a crossing in the sensor grid or use the slider. Follow the row scan to see how a touchscreen finds a finger through the glass.",
  steps: [
    [
      "Send a signal along a row",
      "Two sets of thin electrodes cross under the glass without touching. The controller drives one horizontal row at a time with a changing voltage. Yellow marks the active row.",
      "Driven row",
    ],
    [
      "Listen on the columns",
      "An electric field couples each row to the columns. A finger diverts some of this field. The column under the finger receives a smaller signal when the matching row is active. Compare the blue bars.",
      "Column signals",
    ],
    [
      "Locate the change",
      "The controller compares the readings with a scan of the untouched screen. The row and column with the largest drop identify the touched crossing.",
      "Touch position",
    ],
  ],
  stepTimes: [0.12, 0.4, 0.9],
  parameter: ["Finger position", 1, 12, 6, ""],
  parameterText: (value) => grid[value - 1].label,
  targets: () => grid,
  fact: "Touchscreen electrodes can be made of a transparent conductor such as indium tin oxide, so you see the display beneath them.",
  detail:
    "In this mutual-capacitance example, a nearby conductive finger reduces the coupling between a transmit electrode and a receive electrode. The bars show relative signals for the active row. The final frame recalls the row with the drop. This diagram uses one idealized touch at a time and exaggerated, uncalibrated changes. Real touch controllers sample many intersections and can estimate positions between them.",
  source:
    "https://ww1.microchip.com/downloads/en/DeviceDoc/article_enabling_capacitive_touchscreens.pdf",
  quiz: [
    "What tells this controller where the finger is?",
    "A drop in coupling at a particular crossing",
    "The glass bending until two electrodes touch",
    "The screen getting brighter under the finger",
  ],
  labelPositions: [
    [88, 24],
    [338, 24],
    [170, 24],
  ],
  points(t, selected) {
    const { touch, row } = scan(t, selected);
    return [
      [26, 87 + Math.min(row, rows - 1) * pitch],
      [349, 62],
      [touch.x, touch.y],
    ];
  },
  describeReading(t, selected) {
    const { touch, row, complete, detected } = scan(t, selected);
    const status = complete ? "Scan complete." : `Scanning row ${row + 1}.`;
    return `${status} ${detected ? "Drop detected at " + touch.label : "No drop detected yet"}.`;
  },
  draw(t, selected) {
    const { touch, row, complete, detected } = scan(t, selected);
    const shownRow = complete ? touch.row : row;
    return (
      <>
        <rect x="14" y="49" width="264" height="199" rx="18" fill={paper} />
        {range(rows).map((i) => (
          <path
            key={i}
            d={`M24 ${87 + pitch * i}h244`}
            stroke={i === shownRow ? yellow : "#bac6c9"}
            strokeWidth="16"
          />
        ))}
        {range(columns).map((i) => (
          <path
            key={i}
            d={`M${53 + pitch * i} 61v175`}
            stroke={blue}
            opacity="0.68"
            strokeWidth="11"
          />
        ))}
        {grid.map((cell) => (
          <circle
            key={cell.value}
            cx={cell.x}
            cy={cell.y}
            r="8"
            fill={cell.row === shownRow ? yellow : paper}
            strokeWidth="2"
          />
        ))}
        <circle
          cx={touch.x}
          cy={touch.y}
          r="22"
          fill="#f4977b"
          fillOpacity=".6"
          strokeWidth="3"
        />
        {detected && (
          <circle cx={touch.x} cy={touch.y} r="14" strokeDasharray="3 5" />
        )}
        <rect x="289" y="62" width="121" height="176" rx="14" fill={paper} />
        {range(columns).map((column) => {
          const drop = shownRow === touch.row && column === touch.column;
          return (
            <g key={column} transform={`translate(308 ${111 + 29 * column})`}>
              <text
                y="5"
                textAnchor="middle"
                fontSize="15"
                fill={ink}
                stroke="none"
              >
                {column + 1}
              </text>
              <rect
                x="15"
                y="-6"
                width="72"
                height="12"
                rx="5"
                fill="#d7deeb"
                stroke="none"
              />
              <rect
                x="15"
                y="-6"
                width={drop ? 27 : 72}
                height="12"
                rx="5"
                fill={blue}
                stroke="none"
              />
            </g>
          );
        })}
        <g
          textAnchor="middle"
          fontSize="15"
          fontWeight="bold"
          fill={ink}
          stroke="none"
        >
          <text x="349" y="88">
            Columns
          </text>
          <text x="350" y="224">
            Row {shownRow + 1}
          </text>
          <text x="211" y="270">
            {detected
              ? `Drop at row ${touch.row + 1}, column ${touch.column + 1}`
              : "Scanning for a signal drop…"}
          </text>
        </g>
      </>
    );
  },
};
