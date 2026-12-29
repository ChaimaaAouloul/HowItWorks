type Experiment = {
  question: string;
  time: number;
  cases: [label: string, value: number][];
};

export const experiments: Partial<Record<string, Experiment>> = {
  kidney: {
    question: "Where does each tracer end up?",
    time: 0.96,
    cases: [
      ["Red blood cell", 1],
      ["Water A", 2],
      ["Water B", 3],
    ],
  },
  gps: {
    question: "How does a clock offset change the measured distance?",
    time: 0.93,
    cases: [
      ["1 µs behind", -1],
      ["On time", 0],
      ["1 µs ahead", 1],
    ],
  },
  orbit: {
    question: "Which satellite goes farther around Earth in the same time?",
    time: 0.45,
    cases: [
      ["2 Earth radii", 2],
      ["3 Earth radii", 3],
      ["4 Earth radii", 4],
    ],
  },
  battery: {
    question: "How does the load change the voltage at the terminals?",
    time: 0.85,
    cases: [
      ["5 Ω", 5],
      ["15 Ω", 15],
      ["45 Ω", 45],
    ],
  },
  banking: {
    question: "How does a steeper bank change the turn radius?",
    time: 0.87,
    cases: [
      ["0°", 0],
      ["30°", 30],
      ["60°", 60],
    ],
  },
  settling: {
    question: "How many particles settle before the water leaves?",
    time: 0.98,
    cases: [
      ["5 cm/s", 5],
      ["12 cm/s", 12],
      ["25 cm/s", 25],
    ],
  },
  packets: {
    question: "When do packets have to wait?",
    time: 0.43,
    cases: [
      ["4 Mb/s", 4],
      ["8 Mb/s", 8],
      ["12 Mb/s", 12],
    ],
  },
  lever: {
    question: "Where does the smaller force balance the larger one?",
    time: 0.94,
    cases: [
      ["1 m", 1],
      ["2 m", 2],
      ["3 m", 3],
    ],
  },
  lens: {
    question: "How does the image change across the focal point?",
    time: 0.9,
    cases: [
      ["4 cm", 4],
      ["5 cm", 5],
      ["10 cm", 10],
    ],
  },
  reflection: {
    question: "Which of these rays still leaves the glass?",
    time: 0.82,
    cases: [
      ["41°", 41],
      ["42°", 42],
    ],
  },
  detention: {
    question: "Which inflow can the basin hold without overflowing?",
    time: 0.46,
    cases: [
      ["25 L/s", 25],
      ["50 L/s", 50],
    ],
  },
  chocolate: {
    question: "Which reheat temperature leaves Form V seeds?",
    time: 0.97,
    cases: [
      ["28 °C", 28],
      ["31 °C", 31],
      ["36 °C", 36],
    ],
  },
  loom: {
    question: "Which warp threads cross over the new weft?",
    time: 0.98,
    cases: [
      ["Third pick", 3],
      ["Fourth pick", 4],
    ],
  },
  breeze: {
    question: "How does the breeze change as the land cools?",
    time: 0.9,
    cases: [
      ["Land warmer", 8],
      ["Equal temperatures", 0],
      ["Land cooler", -6],
    ],
  },
  gyroscope: {
    question: "How does turning the other way change the sideways motion?",
    time: 0.91,
    cases: [
      ["Clockwise", -90],
      ["Stopped", 0],
      ["Counterclockwise", 90],
    ],
  },
};
