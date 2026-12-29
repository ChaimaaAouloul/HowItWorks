import { topics } from "./topics";
export type Lesson = {
  id: string;
  title: string;
  category: string;
  color: string;
  summary: string;
  steps: [string, string, string][];
  stepTimes?: number[];
  targets?: (time: number, parameter: number) => {
    x: number;
    y: number;
    size: number;
    value: number;
    label: string;
  }[];
  fact: string;
  detail: string;
  quiz: [string, string, string, string];
  source: string;
  parameter: [string, number, number, number, string];
};
export const lessons: Lesson[] = [
  {
    id: "gears",
    title: "Gears",
    category: "Machines",
    color: "#ffcf45",
    summary:
      "See how interlocking teeth change the speed, direction and turning force of a machine.",
    steps: [
      [
        "Drive gear",
        "Turn the input shaft. Each tooth on the purple wheel travels around its center.",
        "Input shaft",
      ],
      [
        "Meshing teeth",
        "A tooth presses against the side of a neighboring tooth. The two wheels turn in opposite directions.",
        "Contact point",
      ],
      [
        "Driven gear",
        "Count the teeth. The 8-tooth wheel turns twice for every turn of the 16-tooth wheel.",
        "Output shaft",
      ],
    ],
    fact: "A mechanical clock can use a train of gears to make its minute hand turn 12 times as fast as its hour hand.",
    detail:
      "The pitch circles roll together. Their rim speeds match, so angular speeds scale inversely with tooth count. Here the output speed doubles and the ideal output torque halves. Real gears also lose energy to friction.",
    quiz: [
      "If the big gear makes three turns, how many does the small one make?",
      "Six",
      "Three",
      "One and a half",
    ],
    source:
      "https://khkgears.net/new/gear_knowledge/gear_technical_reference/calculation_gear_dimensions.html",
    parameter: ["Input speed", 2, 20, 5, "rpm"],
  },
  {
    id: "rocket",
    title: "Rockets",
    category: "Transportation",
    color: "#a6d9ff",
    summary:
      "A rocket pushes exhaust backward. The exhaust pushes the rocket forward.",
    steps: [
      [
        "Combustion",
        "Fuel reacts with oxidizer in the chamber, producing hot gas at high pressure.",
        "Chamber",
      ],
      [
        "Expansion",
        "Gas expands and accelerates down the nozzle. Raise the thrust to see a stronger jet.",
        "Nozzle",
      ],
      [
        "Liftoff",
        "Once thrust beats weight, the rocket accelerates upward. Compare the height at the same instant.",
        "Exhaust",
      ],
    ],
    fact: "A rocket carries its own oxidizer, so its engine can burn fuel in the vacuum of space.",
    detail:
      "This short launch model starts at rest and holds mass and gravity constant. With negligible drag, height grows as ½g(T/W − 1)t² when thrust exceeds weight. The launch pad supports the vehicle below that threshold. Plume size is illustrative.",
    quiz: [
      "What lets a rocket accelerate in empty space?",
      "Expelling mass backward",
      "Pushing on air",
      "Pulling on clouds",
    ],
    source:
      "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust/",
    parameter: ["Thrust as % of weight", 80, 200, 160, "%"],
  },
  {
    id: "lungs",
    title: "Lungs",
    category: "Human body",
    color: "#ffb6af",
    summary:
      "A sheet of muscle under your lungs changes the space inside your chest to move air.",
    steps: [
      [
        "Inhale",
        "The diaphragm contracts and flattens. The chest expands and pressure in the lungs drops slightly below outside pressure.",
        "Diaphragm",
      ],
      [
        "Fill",
        "Air flows down the windpipe and into branching tubes. Tiny air sacs exchange oxygen and carbon dioxide with blood.",
        "Airways",
      ],
      [
        "Exhale",
        "The diaphragm relaxes and rises. Elastic tissue recoils, raising pressure and driving air back out.",
        "Lung",
      ],
    ],
    fact: "When you play a flute, you use muscles to control how quickly air leaves your lungs.",
    detail:
      "The pleural membranes couple lung movement to the chest wall through a thin fluid layer. Airflow depends on the pressure difference and airway resistance. This view simplifies both lungs and exaggerates their change in size.",
    quiz: [
      "Which way does the diaphragm move during a normal inhale?",
      "Down",
      "Up",
      "It stays still",
    ],
    source: "https://www.nhlbi.nih.gov/health/lungs/respiratory-system",
    parameter: ["Breath depth", 20, 100, 85, "%"],
  },
  {
    id: "orbit",
    title: "Orbits",
    category: "Space",
    color: "#c8baff",
    summary:
      "A satellite moves sideways while gravity bends its path toward Earth. It keeps falling around the planet.",
    steps: [
      [
        "Sideways motion",
        "The black arrow points along the direction of travel. Without gravity the satellite would continue straight.",
        "Velocity",
      ],
      [
        "Gravity",
        "The red arrow points toward Earth. This pull changes the direction of motion continuously.",
        "Earth",
      ],
      [
        "One lap",
        "The satellite returns to its starting point. Move it farther out and compare how long a lap takes.",
        "Satellite",
      ],
    ],
    fact: "Astronauts float inside the space station because both the crew and the station are in free fall.",
    detail:
      "For a circular orbit, GM/r² = v²/r. The period scales with radius to the power 3/2. This compressed-time model uses distance from Earth’s center in Earth radii. Arrow lengths indicate direction only.",
    quiz: [
      "What happens to the period of a larger circular orbit around Earth?",
      "It increases",
      "It decreases",
      "It stays the same",
    ],
    source: "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-1/",
    parameter: ["Orbital radius", 2, 4, 3, "Earth radii"],
  },
  {
    id: "rain",
    title: "Rain",
    category: "Nature",
    color: "#99dfce",
    summary:
      "Water moves from lakes and oceans into the air, forms clouds and falls back to Earth.",
    steps: [
      [
        "Evaporation",
        "Energy from sunlight helps water molecules escape the surface as invisible vapor. The arrows show its path.",
        "Water",
      ],
      [
        "Condensation",
        "Rising air expands and cools. Water vapor can condense on tiny particles to form cloud droplets.",
        "Cloud",
      ],
      [
        "Precipitation",
        "Droplets can collide and merge. Large drops fall when rising air can no longer support them.",
        "Rain",
      ],
    ],
    fact: "Most of the water that evaporates on Earth comes from the oceans.",
    detail:
      "This warm-cloud example leaves out ice crystals, which also play an important role in many storms. The density control changes the number of falling drops shown, without predicting rainfall rates.",
    quiz: [
      "What are the visible parts of a warm cloud made of?",
      "Tiny water droplets",
      "Invisible vapor alone",
      "Pure oxygen",
    ],
    source:
      "https://www.usgs.gov/special-topics/water-science-school/science/water-cycle",
    parameter: ["Drops shown", 4, 40, 24, "drops"],
  },
  ...topics,
];
