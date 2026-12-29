import { type Topic, ink, paper, blue, yellow, range } from "./types";

const scale = 23;
const xAt = (ms: number) => 70 + ms * scale;
const color = (index: number) => (index % 2 ? "#92c1ff" : yellow);

function transfer(t: number, rate: number) {
  const elapsed = 14 * t;
  // A 1,000-byte packet takes 1 ms at the incoming link's 8 Mb/s.
  const duration = 8 / rate;
  const packets = range(6).map((index) => {
    const arrival = index + 1;
    const start = 1 + index * Math.max(1, duration);
    return { index, arrival, start, finish: start + duration };
  });
  const waiting = packets.filter(
    (packet) => packet.arrival <= elapsed && elapsed < packet.start,
  );
  const delivered = packets.filter((packet) => packet.finish <= elapsed);
  return { elapsed, packets, waiting, delivered };
}

function bar(
  index: number,
  start: number,
  finish: number,
  elapsed: number,
  y: number,
) {
  const width = (finish - start) * scale;
  const progress = Math.min(width, Math.max(0, elapsed - start) * scale);
  return (
    <g key={index} transform={`translate(${xAt(start)} ${y})`}>
      <rect width={width} height="26" fill={paper} strokeWidth="1.3" />
      <rect
        width={progress}
        height="26"
        fill={color(index)}
        strokeWidth="1.3"
      />
      <text
        x={width / 2}
        y="18"
        textAnchor="middle"
        fill={ink}
        stroke="none"
        fontWeight="bold"
        fontSize="13"
      >
        {index + 1}
      </text>
    </g>
  );
}

export const packets: Topic = {
  id: "packets",
  title: "Internet packet queues",
  category: "Technology",
  color: "#c4e7d6",
  summary:
    "A router receives data in packets. Change its outgoing speed to see why a message can spend time waiting even when both links are working.",
  steps: [
    [
      "Receive each packet",
      "The upper track shows six numbered packets arriving one after another. This router needs the whole first packet before it can start forwarding it.",
      "Incoming link",
    ],
    [
      "Wait for a turn",
      "When the outgoing link is busy, complete packets wait in order. Try 4 Mb/s and pause near 6 milliseconds to see the line grow.",
      "Waiting packets",
    ],
    [
      "Forward in order",
      "Follow the lower track. Each packet takes twice as long to send at 4 Mb/s as at 8 Mb/s. A faster link can sit idle while it waits for the next complete packet.",
      "Outgoing link",
    ],
  ],
  stepTimes: [0.12, 0.43, 0.95],
  parameter: ["Outgoing speed", 4, 12, 4, "Mb/s"],
  fact: "A video call can lag while a large upload fills a router’s queue. Putting just 8,000 bits onto an 8 million bit-per-second link takes one millisecond.",
  detail:
    "Each outlined block is a scheduled transmission. Color fills as the bits go out. The input is always 8 Mb/s. At an output rate R in Mb/s each 1,000-byte packet takes 8/R milliseconds to transmit. This store-and-forward router starts each transmission as soon as the packet is complete and the output is free. The queue excludes the packet already being sent. Propagation, processing, other traffic and buffer limits are omitted.",
  quiz: [
    "When does a packet wait in this router’s queue?",
    "When it has arrived and the output is still busy",
    "Only after it reaches its destination",
    "Only when the incoming link stops working",
  ],
  source:
    "https://www.eecs.umich.edu/courses/eecs489/w10/winter10/lectures/lecture2_2_new.pdf",
  labelPositions: [
    [145, 25],
    [310, 120],
    [310, 120],
  ],
  points: () => [
    [86, 59],
    [215, 121],
    [244, 158],
  ],
  describeReading(t, rate) {
    const { elapsed, waiting, delivered, packets } = transfer(t, rate);
    return `Time ${elapsed.toFixed(2)} milliseconds. Waiting ${waiting.length}. Delivered ${delivered.length} of 6. Last packet finishes at ${packets[5].finish.toFixed(2)} milliseconds.`;
  },
  draw(t, rate) {
    const { elapsed, waiting, delivered, packets } = transfer(t, rate);
    return (
      <>
        <g fontSize="14" fill={ink} stroke="none" fontWeight="bold">
          <text x="18" y="80">
            In
          </text>
          <text x="18" y="128">
            Queue
          </text>
          <text x="18" y="179">
            Out
          </text>
          <text x="290" y="42">
            8 Mb/s
          </text>
        </g>
        {packets.map(({ index, arrival }) =>
          bar(index, index, arrival, elapsed, 61),
        )}
        {packets.map(({ index, start, finish }) =>
          bar(index, start, finish, elapsed, 160),
        )}
        <rect
          x="80"
          y="101"
          width="139"
          height="38"
          rx="9"
          fill={paper}
          strokeWidth="1.5"
        />
        {waiting.map(({ index }, slot) => (
          <g key={index} transform={`translate(${98 + slot * 31} 120)`}>
            <circle r="11" fill={color(index)} strokeWidth="1.5" />
            <text
              y="5"
              textAnchor="middle"
              fontSize="13"
              fontWeight="bold"
              stroke="none"
              fill={ink}
            >
              {index + 1}
            </text>
          </g>
        ))}
        <path
          d={`M${xAt(elapsed)} 50v9m0 29v7m0 55v9m0 28v8`}
          stroke={blue}
          strokeWidth="3"
        />
        <path d="M70 199H392" strokeWidth="1.3" />
        {range(8).map((index) => (
          <g key={index} transform={`translate(${xAt(index * 2)} 199)`}>
            <path d="M0 0v4" strokeWidth="1.3" />
            <text
              y="20"
              fontSize="13"
              textAnchor="middle"
              stroke="none"
              fill={ink}
            >
              {index * 2}
            </text>
          </g>
        ))}
        <text
          x="210"
          y="255"
          fontSize="16"
          textAnchor="middle"
          stroke="none"
          fill={ink}
          fontWeight="bold"
        >
          {elapsed.toFixed(2)} ms · {waiting.length} waiting ·{" "}
          {delivered.length} delivered
        </text>
      </>
    );
  },
};
