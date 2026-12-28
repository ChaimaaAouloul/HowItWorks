import { type Topic, ink, paper, yellow } from "./types";

const center = 210;
const wall = 179;
const halfGap = (width: number) => width / 2;
const plateletPositions = [
  [-1, -5],
  [1, 3],
  [-0.67, 6],
  [0.65, -7],
  [-0.4, -7],
  [0.36, 7],
  [-0.16, 5],
  [0.14, -11],
];

function platelet(t: number, index: number, width: number) {
  const finish = 0.21 + index * 0.061;
  const fraction = Math.max(0, Math.min(1, (t - finish + 0.2) / 0.2));
  const [offset, level] = plateletPositions[index];
  const x = center + halfGap(width) * offset;
  const startX = 12 + index * 18;
  const startY = 120 + (index % 3) * 13;
  return {
    x: startX + fraction * (x - startX),
    y: startY + fraction * (wall + level - startY),
    attached: fraction === 1,
  };
}

export const clot: Topic = {
  id: "clot",
  title: "How platelets plug a cut",
  category: "Human body",
  color: "#f6d3d5",
  summary:
    "A cut exposes the inside of a blood vessel wall. Watch platelets stick to the damaged edges and build a plug that fibrin fibers help hold together.",
  steps: [
    [
      "Catch passing platelets",
      "The inner surface normally keeps platelets from sticking. A break exposes collagen beneath it. A protein called von Willebrand factor binds to exposed collagen and helps catch passing platelets.",
      "Damaged wall",
    ],
    [
      "Build the platelet plug",
      "The first platelets change shape and release signals. More platelets become sticky and join the cluster, helping cover the break.",
      "Platelet plug",
    ],
    [
      "Reinforce with fibrin",
      "Clotting reactions produce strands of fibrin. The fibers form a mesh around the plug and help hold blood cells and platelets in the clot.",
      "Fibrin mesh",
    ],
  ],
  stepTimes: [0.29, 0.63, 0.94],
  parameter: ["Illustrated break width", 40, 94, 66, "units"],
  fact: "The same clotting system that plugs a damaged vessel is normally kept in check so blood can keep moving through healthy vessels.",
  detail:
    "This schematic separates overlapping events in hemostasis. Platelets adhere at a damaged vessel wall, become activated and aggregate. Clotting reactions generate thrombin, which converts soluble fibrinogen to fibrin. The drawing uses eight representative platelets and arbitrary diagram units. It does not model bleeding time, platelet counts, vessel constriction or the clinical severity of a cut.",
  source:
    "https://www.msdmanuals.com/home/blood-disorders/blood-clotting-process/how-blood-clots",
  quiz: [
    "What reinforces the platelet plug?",
    "A mesh of fibrin fibers",
    "The outer layer of skin",
    "Fresh red blood cells making new vessel walls",
  ],
  labelPositions: [
    [103, 245],
    [115, 245],
    [318, 245],
  ],
  points(t, width) {
    return [
      [center - halfGap(width), wall + 5],
      [center - 4, wall - 4],
      [center + 10, wall + 6],
    ];
  },
  describeReading(t, width) {
    const attached = plateletPositions.filter(
      (_, index) => platelet(t, index, width).attached,
    ).length;
    const mesh =
      t >= 0.69 ? "Fibrin mesh forming." : "Fibrin mesh not shown yet.";
    return `Illustrated break width ${width} units. ${attached} of 8 illustrated platelets attached. ${mesh}`;
  },
  draw(t, width) {
    const left = center - halfGap(width);
    const right = center + halfGap(width);
    return (
      <>
        <path
          d={`M12 73H408V${wall}H${right}l-9 26h${left - right + 18}l-9-26H12Z`}
          fill="#ee9299"
          stroke="none"
        />
        <rect x="12" y="55" width="396" height="21" rx="5" fill="#b36479" />
        <path
          d={`M12 ${wall}H${left}l-7 11 5 12H12Z M408 ${wall}H${right}l7 11-5 12H408Z`}
          fill="#b36479"
        />
        <path
          d={`M${left} ${wall}l-7 11 5 12M${right} ${wall}l7 11-5 12`}
          stroke="#8d3c5e"
          strokeWidth="4"
        />
        {[16, 122, 247, 334].map((start) => (
          <ellipse
            key={start}
            cx={26 + ((start + 370 * t) % 367)}
            cy={99 + (start % 21)}
            rx="12"
            ry="6"
            fill="#c24857"
          />
        ))}
        {plateletPositions.map((_, index) => {
          const { x, y, attached } = platelet(t, index, width);
          return attached ? (
            <path
              key={index}
              d={`M${x - 10} ${y}l6-3 1-6 6 5 7-1-4 6 4 6-7-2-5 5-2-6Z`}
              fill={yellow}
              strokeWidth="2"
            />
          ) : (
            <ellipse
              key={index}
              cx={x}
              cy={y}
              rx="8"
              ry="4"
              fill={yellow}
              strokeWidth="2"
            />
          );
        })}
        {t >= 0.69 && (
          <g
            stroke="#60468b"
            strokeWidth="2.5"
            opacity={Math.min(1, (t - 0.69) * 8)}
          >
            <path
              d={`M${left} 174Q210 210 ${right} 171M${left} 190Q210 155 ${right} 188M${left + 5} 178L${right - 9} 190M${left + 6} 189L${right - 4} 177`}
            />
          </g>
        )}
        <rect
          x="127"
          y="14"
          width="166"
          height="29"
          rx="14"
          fill={paper}
          strokeWidth="2"
        />
        <text
          x="210"
          y="34"
          fontSize="15"
          textAnchor="middle"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          Blood flow →
        </text>
      </>
    );
  },
};
