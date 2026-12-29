import { useRef, useEffect, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { lessons, type Lesson } from "./lessons";

const aliases: Record<string, string> = {
  alveoli: "oxygen exchange air sacs",
  battery: "batteries emf voltage internal resistance energy current cell terminal load",
  chocolate: "tempering dark chocolate cocoa butter crystal snap melting heating food",
  touchscreen: "touch screen smartphone phone tablet tap sensor finger mutual capacitance electrodes",
  bike: "bike gear ratios pedaling",
  buoyancy: "ships boats floating sinking",
  circuit: "electricity wiring ohm's law",
  clock: "watch clockwork motion work hands",
  doppler: "siren pitch frequency shift",
  dam: "hydropower power station",
  digestion: "digestive system carbohydrates glucose sugars saliva enzymes absorption intestine",
  kidney: "kidneys renal filtration nephron urine water glomerulus blood reabsorption tubule",
  treatment: "tap drinking water cleaning filtration sedimentation flocculation",
  tower: "hydrostatics head gauge tap tank municipal water supply",
  earthquake: "seismic waves seismology",
  ocean: "ocean waves sea shallow water tsunami depth beach wavelength",
  lens: "converging convex lens magnifying glass real virtual image ray tracing focal point",
  cullet: "recycle bottles waste infrared ceramic optical sorting glass recycling",
  engine: "four stroke internal combustion gasoline petrol",
  fridge: "fridge freezer refrigeration",
  hearing: "ears sound eardrums",
  vision: "eyes eyesight accommodation cornea retina focusing sight",
  microwave: "cooking heating food water molecules heat energy dielectric magnetron",
  washer: "laundry washing machines centrifugal force spin dryer drum centrifuge",
  transformer: "power grid turns voltage electricity ac alternating magnetic induction substations",
  thunder: "lightning thunder flash delay sound speed strike storm rumble",
  thunderstorm: "storm weather convection cumulus cumulonimbus rain cloud gust front updraft downdraft",
  heart: "blood circulation cardiac pump",
  clot: "blood clotting platelet plug fibrin hemostasis cut wound vessel",
  lift: "hydraulics car jack",
  lever: "torque balance seesaw fulcrum moment force pivot wrench",
  gyroscope: "gyro mems phone rotation angular rate acceleration coriolis vibrator sensor differential capacitance",
  packets: "internet data wifi network router buffer packet switching bandwidth delay latency",
  gps: "global positioning system satellite navigation phone clock timing radio signal pseudorange distance gnss",
  orbit: "satellite earth gravity circular orbital speed period kepler space station freefall",
  loom: "weaving woven clothing cloth textile yarn warp weft heddle shuttle plain weave",
  lock: "boat canal waterway sluice gates elevation",
  lungs: "breathing inhaling exhaling",
  microphone: "mic recording audio",
  muscles: "biceps triceps arm elbow flex extension",
  motor: "dc motor electromagnetism",
  moon: "moon phases lunar waxing waning new full crescent gibbous quarter moonlight",
  settling: "sewage wastewater clarifier sedimentation sludge gravity settling basin",
  detention: "stormwater runoff storm drain detention pond flooding spillway flood basin",
  banking:
    "plane aeroplane aircraft flight roll bank angle lift coordinated turn centripetal acceleration",
  pen: "ball point writing ink",
  photosynthesis: "plants sunlight",
  pump: "reciprocating water pump",
  rain: "water cycle rainfall",
  breeze: "sea land ocean coastal breeze winds air circulation convection temperature coast onshore offshore",
  refraction: "refraction snell's law bent straw",
  prism: "rainbow spectrum dispersion white light",
  speaker: "loudspeakers audio",
  suspension: "cable bridge golden gate bridge cable sag tension",
  turnout: "railroad track train switch points",
  zipper: "zip fastener",
};

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const index = lessons.map((item) => ({
  item,
  title: normalize(item.title),
  text: normalize(
    [
      item.title,
      aliases[item.id],
      item.parameter[0],
      item.category,
      item.summary,
      item.fact,
      item.detail,
      ...item.steps.flat(),
    ].join(" "),
  ),
}));
export function findLessons(query: string) {
  if (!query.trim()) return lessons.slice();
  const phrase = normalize(query)
    .replace(/^how (?:does|do) (?:an? |the )?(.+) work$/, "$1")
    .replace(/^how (?:an? |the )?(.+) works?$/, "$1");
  if (!phrase) return [];
  const terms = phrase.split(/\s+/);
  function rank(title: string) {
    if (title === phrase) return 0;
    if (title.startsWith(phrase) || title.includes(" " + phrase)) return 1;
    if (title.includes(phrase)) return 2;
    if (terms.some((term) => title.includes(term))) return 3;
    return 4;
  }
  return index
    .filter(({ text }) => terms.every((term) => text.includes(term)))
    .sort((a, b) => rank(a.title) - rank(b.title))
    .map((entry) => entry.item);
}

const connections: Record<string, string[]> = {
  gears: ["engine", "clock", "bike"],
  clock: ["gears", "pendulum", "bike"],
  bike: ["gears", "turnout", "engine"],
  turnout: ["bike", "bridge", "friction"],
  lift: ["lever", "engine", "pump"],
  lever: ["lift", "muscles", "gears"],
  gyroscope: ["touchscreen", "microphone", "banking"],
  packets: ["touchscreen", "waves", "microphone"],
  gps: ["orbit", "gyroscope", "waves"],
  loom: ["zipper", "papermaking", "glass"],
  pump: ["lift", "engine", "toilet"],
  buoyancy: ["lift", "dam", "rain"],
  friction: ["bike", "lift", "pendulum"],
  fridge: ["pump", "motor", "circuit"],
  rocket: ["orbit", "engine", "seasons"],
  lungs: ["heart", "alveoli", "waves"],
  alveoli: ["lungs", "heart", "photosynthesis"],
  orbit: ["rocket", "eclipse", "seasons"],
  moon: ["eclipse", "orbit", "seasons"],
  banking: ["orbit", "bike", "rocket"],
  rain: ["dam", "seasons", "photosynthesis"],
  breeze: ["thunderstorm", "ocean", "seasons"],
  photosynthesis: ["rain", "seasons", "lungs"],
  waves: ["speaker", "pendulum", "earthquake"],
  earthquake: ["waves", "ocean", "friction"],
  ocean: ["waves", "earthquake", "buoyancy"],
  speaker: ["waves", "microphone", "hearing"],
  microphone: ["speaker", "hearing", "waves"],
  hearing: ["speaker", "waves", "doppler"],
  vision: ["camera", "refraction", "hearing"],
  washer: ["motor", "pump", "fridge"],
  transformer: ["circuit", "motor", "dam"],
  thunderstorm: ["rain", "thunder", "seasons"],
  thunder: ["thunderstorm", "waves", "hearing"],
  doppler: ["waves", "hearing", "speaker"],
  prism: ["refraction", "reflection", "camera"],
  circuit: ["battery", "speaker", "motor"],
  battery: ["circuit", "motor", "transformer"],
  touchscreen: ["circuit", "camera", "microphone"],
  motor: ["circuit", "speaker", "gears"],
  dam: ["rain", "detention", "treatment"],
  treatment: ["tower", "settling", "pump"],
  settling: ["treatment", "toilet", "pump"],
  detention: ["rain", "settling", "dam"],
  lock: ["dam", "buoyancy", "treatment"],
  tower: ["dam", "lift", "treatment"],
  toilet: ["dam", "lift", "buoyancy"],
  vacuum: ["pump", "lungs", "motor"],
  microwave: ["bread", "fridge", "transformer"],
  bridge: ["suspension", "lift", "dam"],
  suspension: ["bridge", "lift", "turnout"],
  pen: ["gears", "glass", "zipper"],
  zipper: ["gears", "pen", "friction"],
  glass: ["cullet", "camera", "papermaking"],
  cullet: ["glass", "settling", "papermaking"],
  papermaking: ["glass", "rain", "bread"],
  bread: ["digestion", "chocolate", "fridge"],
  chocolate: ["bread", "microwave", "fridge"],
  digestion: ["bread", "photosynthesis", "heart"],
  kidney: ["heart", "digestion", "alveoli"],
  engine: ["gears", "rocket", "heart"],
  camera: ["lens", "glass", "telescope"],
  lens: ["camera", "vision", "telescope"],
  telescope: ["camera", "refraction", "orbit"],
  refraction: ["reflection", "prism", "camera"],
  reflection: ["refraction", "telescope", "glass"],
  eclipse: ["moon", "orbit", "camera"],
  pendulum: ["waves", "gears", "orbit"],
  heart: ["lungs", "clot", "pump"],
  clot: ["heart", "alveoli", "muscles"],
  muscles: ["heart", "lift", "motor"],
  seasons: ["orbit", "eclipse", "rain"],
};
export function relatedLessons(item: Lesson) {
  const featured = connections[item.id] ?? [];
  const rank = (candidate: Lesson) => {
    const selected = featured.indexOf(candidate.id);
    if (selected >= 0) return selected;
    return candidate.category === item.category ? 3 : 4;
  };
  return lessons
    .filter((candidate) => candidate !== item)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3);
}

export function GlobalSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const results = findLessons(value);
  function open() {
    setValue("");
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (dialog.current?.open || event.target instanceof HTMLInputElement)
        return;
      if (
        event.key === "/" ||
        ((event.metaKey || event.ctrlKey) && event.key === "k")
      ) {
        event.preventDefault();
        open();
      }
    }
    function close() {
      dialog.current?.close();
    }
    window.addEventListener("keydown", key);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("hashchange", close);
    };
  }, []);
  return (
    <>
      <button
        aria-label="Search all topics"
        title="Search all topics (/)"
        onClick={open}
      >
        <Search />
      </button>
      <dialog
        ref={dialog}
        aria-label="Search all topics"
        className="allSearch"
        onKeyDown={(event) => {
          if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
          const links = Array.from(event.currentTarget.querySelectorAll("a"));
          if (!links.length || !input.current) return;
          const controls: HTMLElement[] = [input.current, ...links];
          const current = controls.indexOf(
            document.activeElement as HTMLElement,
          );
          if (current < 0) return;
          event.preventDefault();
          const step = event.key === "ArrowDown" ? 1 : -1;
          controls[
            (current + step + controls.length) % controls.length
          ].focus();
        }}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (results.length) {
              dialog.current?.close();
              location.hash = results[0].id;
            }
          }}
        >
          <Search />
          <input
            ref={input}
            aria-label="Find a lesson"
            type="search"
            placeholder="Search all topics"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </form>
        <div className="results">
          {results.map((lesson) => (
            <a
              href={"#" + lesson.id}
              key={lesson.id}
              onClick={() => dialog.current?.close()}
            >
              <span style={{ backgroundColor: lesson.color }} />
              <div>
                {lesson.title}
                <small>{lesson.category}</small>
              </div>
              <ArrowRight />
            </a>
          ))}
          {!results.length && (
            <p role="status">No matching topics. Try a shorter search.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
