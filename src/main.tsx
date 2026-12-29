import { GlobalSearch, findLessons, relatedLessons } from "./discovery";
import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Bookmark,
  ChartNoAxesColumn,
  Compass,
  Shuffle,
  Sun,
  Moon,
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Search,
  Share2,
  Download,
  Lightbulb,
  Check,
  ExternalLink,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import { lessons, type Lesson } from "./lessons";
import { Art } from "./Art";
import { experiments } from "./experiments";
import {
  downloadCard,
  downloadAnimation,
  downloadVideo,
  RecordingInterrupted,
  recordingFormat,
} from "./export";

const supportsVideo = Boolean(recordingFormat());

function ModelUnavailable() {
  function refresh() {
    const url = new URL(location.href);
    url.searchParams.set("refresh", Date.now().toString());
    location.replace(url);
  }
  return (
    <div className="model-error">
      <p role="alert">
        The 3D model couldn’t load. Choose the 2D diagram above or reload for
        the latest version.
      </p>
      <button onClick={refresh}>Reload lesson</button>
    </div>
  );
}

const GearModel = lazy(() =>
  import("./GearModel").catch(() => ({ default: ModelUnavailable })),
);
const lessonIds = new Set(lessons.map(({ id }) => id));

function readLessonIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => lessonIds.has(id)))];
}

function readTheme(value: unknown) {
  return value === true;
}

function useStored<T>(key: string, parse: (value: unknown) => T) {
  // GitHub Pages projects on the same host share local storage.
  const storageKey = "howitworks:" + key;
  function read() {
    try {
      const raw = localStorage.getItem(storageKey) ?? localStorage.getItem(key);
      return parse(JSON.parse(raw ?? "null"));
    } catch {
      return parse(null);
    }
  }
  const [value, set] = useState<T>(read);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) set(read());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [storageKey, key, parse]);

  function update(next: T) {
    set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Private browsing can block storage. */
    }
  }
  return [value, update] as const;
}

const playbackSpeeds = [0.25, 0.5, 1, 1.5, 2];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function useClock(initial = 0, initialSpeed = 1, paused = false) {
  const [playing, play] = useState(() => !paused && !reducedMotion.matches);
  const [time, seek] = useState(initial);
  const [speed, setSpeed] = useState(initialSpeed);
  useEffect(() => {
    function pauseForReducedMotion() {
      if (reducedMotion.matches) play(false);
    }
    reducedMotion.addEventListener("change", pauseForReducedMotion);
    // The preference can change between the first render and subscription.
    pauseForReducedMotion();
    return () =>
      reducedMotion.removeEventListener("change", pauseForReducedMotion);
  }, []);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame: number;
    function tick(now: number) {
      const dt = (Math.max(0, Math.min(100, now - last)) * speed) / 12000;
      last = now;
      seek((prev) => (prev + dt) % 1);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);
  return { playing, play, time, seek, speed, setSpeed };
}
function Feature() {
  const { playing, play, time } = useClock(0.18);
  return (
    <section className="feature">
      <div className="intro">
        <strong>
          <Sparkles size={16} fill="currentColor" /> Featured explanation
        </strong>
        <h1>
          How do gears <br />
          work?
        </h1>
        <p>{lessons[0].summary}</p>
        <a className="primary" href="#gears">
          Explore gears <ArrowRight size={19} />
        </a>
      </div>
      <div className="heroArt">
        <Art lesson={lessons[0]} t={time} />
      </div>
      <button
        className="toggle"
        aria-label={playing ? "Pause preview" : "Play preview"}
        onClick={() => play(!playing)}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </section>
  );
}
function Save({
  saved,
  toggle,
  title,
}: {
  saved: boolean;
  toggle: () => void;
  title: string;
}) {
  return (
    <button
      className="save"
      aria-label={saved ? "Remove bookmark for " + title : "Bookmark " + title}
      aria-pressed={saved}
      onClick={toggle}
    >
      <Bookmark fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
function Cards({
  items,
  saved,
  done,
  toggle,
  atTopLevel = false,
}: {
  items: Lesson[];
  saved: string[];
  done: string[];
  toggle: (id: string) => void;
  atTopLevel?: boolean;
}) {
  const Title = atTopLevel ? "h2" : "h3";
  return (
    <div className="cards">
      {items.map((item) => (
        <article key={item.id}>
          <a href={"#" + item.id}>
            <div className="art" style={{ backgroundColor: item.color }}>
              <Art lesson={item} />
            </div>
            <div className="info">
              <small>
                {item.category}
                {done.includes(item.id) && " · Completed"}
              </small>
              <Title className="card-title">
                {item.title}
                <ArrowRight />
              </Title>
            </div>
          </a>
          <Save
            title={item.title}
            saved={saved.includes(item.id)}
            toggle={() => toggle(item.id)}
          />
        </article>
      ))}
    </div>
  );
}
function nextUnsolved(item: Lesson, done: string[]) {
  const start = lessons.indexOf(item);
  for (let offset = 1; offset < lessons.length; offset++) {
    const candidate = lessons[(start + offset) % lessons.length];
    if (!done.includes(candidate.id)) return candidate;
  }
}

function Player({
  item,
  nextQuiz,
  complete,
}: {
  item: Lesson;
  nextQuiz?: Lesson;
  complete: () => void;
}) {
  const [label, min, max, defaultValue, unit] = item.parameter;
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const [value, setValue] = useState(() => {
    const raw = params.get("p");
    if (!raw?.trim() || !Number.isFinite(Number(raw))) return defaultValue;
    return Math.max(min, Math.min(max, Math.round(Number(raw))));
  });
  const parameterText = item.parameterText?.(value) ?? `${value} ${unit}`.trim();
  const [model, showModel] = useState(false);
  const [answer, choose] = useState("");
  const [notice, notify] = useState("");
  useEffect(() => {
    if (!notice || notice.startsWith("Preparing")) return;
    const timer = setTimeout(() => notify(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const position = Number(params.get("at"));
  const snapshot =
    Boolean(params.get("at")?.trim()) && position >= 0 && position < 1;
  const requestedSpeed = Number(params.get("speed"));
  const { playing, play, time, seek, speed, setSpeed } = useClock(
    snapshot ? position : 0,
    playbackSpeeds.includes(requestedSpeed) ? requestedSpeed : 1,
    snapshot || params.has("quiz"),
  );
  const active = Math.floor(time * item.steps.length);
  const experiment = experiments[item.id];
  const comparing = !playing && time === experiment?.time;
  const [question, correct, ...wrong] = item.quiz;
  const options = [...wrong];
  options.splice(item.title.length % 3, 0, correct);
  useEffect(() => {
    if (params.has("quiz")) {
      const quiz = document.getElementById("quiz");
      quiz?.focus({ preventScroll: true });
      quiz?.scrollIntoView({ block: "center" });
    }
  }, []);
  async function share(quiz = false) {
    const link = new URL(location.href);
    const settings = new URLSearchParams({ p: String(value) });
    if (quiz) settings.set("quiz", "1");
    else {
      if (!playing) settings.set("at", String(time));
      if (speed !== 1) settings.set("speed", String(speed));
    }
    link.hash = item.id + "?" + settings;
    const url = link.href;
    try {
      await navigator.clipboard.writeText(url);
      notify("Link copied");
    } catch {
      window.prompt("Copy link", url);
    }
  }
  const [busy, setBusy] = useState<"card" | "gif" | "video" | null>(null);
  const [recorded, setRecorded] = useState(0);
  const video = useRef<AbortController | null>(null);
  useEffect(() => {
    function cancelWhenHidden() {
      if (document.hidden) video.current?.abort();
    }
    document.addEventListener("visibilitychange", cancelWhenHidden);
    return () => {
      document.removeEventListener("visibilitychange", cancelWhenHidden);
      video.current?.abort();
    };
  }, []);
  async function exportMedia(type: "card" | "gif" | "video") {
    setBusy(type);
    if (type === "video") {
      setRecorded(0);
      video.current = new AbortController();
    }
    notify(
      type === "video"
        ? "Preparing video… Keep this tab open."
        : "Preparing " + type + "…",
    );
    try {
      if (type === "card")
        await downloadCard(item, canvas.current!.querySelector("svg")!);
      else if (type === "video")
        await downloadVideo(
          item,
          value,
          speed,
          video.current!.signal,
          setRecorded,
        );
      else await downloadAnimation(item, value, speed);
      notify("Download ready");
    } catch (error) {
      if (video.current?.signal.aborted) notify("Video canceled");
      else if (error instanceof RecordingInterrupted)
        notify("Recording interrupted. Keep the tab active and try again.");
      else notify("Export failed. Try again in a modern browser.");
    } finally {
      video.current = null;
      setBusy(null);
    }
  }
  function download() {
    const svg = canvas
      .current!.querySelector("svg")!
      .cloneNode(true) as SVGElement;
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("width", "1260");
    svg.setAttribute("height", "840");
    svg.style.backgroundColor = item.color;
    const link = document.createElement("a");
    link.href =
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.outerHTML);
    link.download = item.id + ".svg";
    link.click();
  }
  return (
    <>
      <div className="heading">
        <h1 id="main-title">{item.title}</h1>
        <button onClick={() => share()}>
          <Share2 /> Share
        </button>
      </div>
      <p>{item.summary}</p>
      <div className="player">
        <div className="panel" ref={panel}>
          {item.id === "gears" && (
            <div className="mode">
              <button aria-pressed={!model} onClick={() => showModel(false)}>
                2D diagram
              </button>
              <button aria-pressed={model} onClick={() => showModel(true)}>
                3D model
              </button>
            </div>
          )}
          {model && (
            <Suspense fallback={<p>Loading model…</p>}>
              <GearModel angle={(time * value * 2 * Math.PI) / 5} />
            </Suspense>
          )}
          <div
            hidden={model}
            className="stage"
            ref={canvas}
            style={{ backgroundColor: item.color }}
          >
            <Art lesson={item} t={time} p={value} active={active} />
            {item.targets && (
              <div role="radiogroup" aria-label={label}>
                {item.targets(time, value).map((target) => (
                  <input
                    key={target.value}
                    type="radio"
                    className="diagram-target"
                    name="diagram-target"
                    aria-label={target.label}
                    checked={target.value === value}
                    onChange={() => setValue(target.value)}
                    style={{
                      left: (target.x / 420) * 100 + "%",
                      top: (target.y / 280) * 100 + "%",
                      width: (target.size / 420) * 100 + "%",
                      height: (target.size / 280) * 100 + "%",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="controls">
            <button
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => play(!playing)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              aria-label="Replay"
              onClick={() => {
                seek(0);
                play(true);
              }}
            >
              <RotateCcw />
            </button>
            <input
              type="range"
              aria-label="Timeline"
              aria-valuetext={`Step ${active + 1} of ${item.steps.length}, ${item.steps[active][0]}, ${Math.round(time * 100)}%`}
              min="0"
              max="0.999"
              step=".001"
              value={time}
              onChange={(e) => {
                play(false);
                seek(+e.target.value);
              }}
            />
            <select
              aria-label="Speed"
              value={speed}
              onChange={(e) => setSpeed(+e.target.value)}
            >
              {playbackSpeeds.map((n) => (
                <option value={n} key={n}>
                  {n}×
                </option>
              ))}
            </select>
          </div>
          <label className="parameter">
            {label} · {parameterText}
            <input
              type="range"
              aria-label={label}
              aria-valuetext={parameterText}
              min={min}
              max={max}
              value={value}
              onChange={(e) => setValue(+e.target.value)}
            />
          </label>
          {experiment && (
            <div
              className="experiment"
              role="group"
              aria-labelledby="experiment-question"
            >
              <p id="experiment-question">{experiment.question}</p>
              <div className="filters">
                {experiment.cases.map(([name, preset]) => (
                  <button
                    key={preset}
                    aria-pressed={comparing && value === preset}
                    onClick={() => {
                      play(false);
                      seek(experiment.time);
                      setValue(preset);
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <output aria-label="Experiment result" aria-live="polite" aria-atomic="true">
                {comparing && item.describeReading?.(time, value)}
              </output>
            </div>
          )}
        </div>
        <div className="steps">
          <h2>Step by step</h2>
          {item.steps.map(([title, text, part], i) => (
            <button
              key={title}
              aria-pressed={active === i}
              onClick={() => {
                play(false);
                const diagram = panel.current?.querySelector(
                  model ? "canvas" : ".stage",
                );
                diagram?.scrollIntoView({ block: "nearest" });
                seek(item.stepTimes?.[i] ?? (i + 0.5) / item.steps.length);
              }}
            >
              <b>
                {i + 1}. {title}
              </b>
              <span>{text}</span>
              <small>{part}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="actions">
        <button onClick={download}>
          <Download /> Diagram
        </button>
        <button disabled={!!busy} onClick={() => exportMedia("card")}>
          <Download /> Fact card
        </button>
        <button disabled={!!busy} onClick={() => exportMedia("gif")}>
          <Download /> GIF
        </button>
        {supportsVideo &&
          (busy === "video" ? (
            <>
              <button onClick={() => video.current?.abort()}>
                <X /> Cancel video
              </button>
              <label className="recording">
                <progress
                  aria-label="Video recorded"
                  max="100"
                  value={recorded}
                />
                {recorded}%
              </label>
            </>
          ) : (
            <button disabled={!!busy} onClick={() => exportMedia("video")}>
              <Download /> Vertical video
            </button>
          ))}
        <span className="notice" role="status">
          {notice}
        </span>
      </div>
      <div className="learn">
        <div>
          <h2>
            <Lightbulb /> Did you know?
          </h2>
          <p>{item.fact}</p>
          <details>
            <summary>Go deeper</summary>
            <p>{item.detail}</p>
          </details>
          <a
            className="source"
            href={item.source}
            target="_blank"
            rel="noreferrer"
          >
            Source · {new URL(item.source).hostname} <ExternalLink />
          </a>
        </div>
        <div
          id="quiz"
          role="group"
          aria-labelledby="quiz-heading"
          aria-describedby="quiz-question"
          tabIndex={-1}
        >
          <div className="heading">
            <h2 id="quiz-heading">Quick quiz</h2>
            <button aria-label="Share quiz" onClick={() => share(true)}>
              <Share2 />
            </button>
          </div>
          <p id="quiz-question">{question}</p>
          {options.map((option) => (
            <button
              key={option}
              aria-pressed={answer === option}
              onClick={() => {
                choose(option);
                if (option === correct) complete();
              }}
            >
              {option}
              {answer === option && (answer === correct ? <Check /> : <X />)}
            </button>
          ))}
          <b role="status">
            {answer &&
              (answer === correct
                ? "Correct! Lesson completed."
                : "Try again.")}
          </b>
          {answer === correct && (
            <a
              className="next-quiz"
              href={nextQuiz ? "#" + nextQuiz.id + "?quiz=1" : "#progress"}
            >
              {nextQuiz
                ? "Next unsolved quiz · " + nextQuiz.title
                : "All quizzes solved · View progress"}
              <ArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </>
  );
}
const categories = ["All", ...new Set(lessons.map((l) => l.category))];

function App() {
  const [hash, go] = useState(location.hash);

  const [dark, theme] = useStored("dark", readTheme);
  const [saved, save] = useStored("saved", readLessonIds);
  const [done, finish] = useStored("done", readLessonIds);
  const id = hash.slice(1).split("?")[0];
  const route = id || "explore";
  const previousRoute = useRef(route);
  const main = useRef<HTMLElement>(null);
  const item = lessons.find((l) => l.id === id);
  const library = id === "saved" || id === "progress";
  const CatalogHeading = library ? "h1" : "h2";
  const catalogTitle =
    id === "saved"
      ? "Saved topics"
      : id === "progress"
        ? "Your progress"
        : "Explore topics";
  const toggle = (key: string) =>
    save(
      saved.includes(key) ? saved.filter((s) => s !== key) : [...saved, key],
    );
  useEffect(() => {
    function change() {
      go(location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    if (previousRoute.current === route) return;
    previousRoute.current = route;
    if (item && new URLSearchParams(hash.split("?")[1]).has("quiz")) return;
    main.current?.focus({ preventScroll: true });
  }, [hash, item, route]);
  useEffect(() => {
    document.title =
      (item?.title ?? (library ? catalogTitle : "Explore")) + " · HowItWorks";
  }, [catalogTitle, item, library]);
  const filters = new URLSearchParams(hash.split("?")[1]);
  const query = filters.get("q") ?? "";
  const unsolved = id === "progress" && filters.get("quiz") === "unsolved";
  const category =
    categories.find((c) => c === filters.get("category")) ?? "All";

  function updateFilters(
    term: string,
    selected: string,
    showUnsolved = unsolved,
  ) {
    const params = new URLSearchParams();
    if (showUnsolved) params.set("quiz", "unsolved");
    if (selected !== "All") params.set("category", selected);
    if (term) params.set("q", term);
    const route = library ? id : "explore";
    const next = "#" + route + (params.size ? "?" + params : "");
    // Keep a single history entry for edits, so Back restores the full search.
    history.replaceState(history.state, "", next);
    go(next);
  }

  const items = findLessons(query).filter(
    (l) =>
      (id !== "saved" || saved.includes(l.id)) &&
      (id !== "progress" || done.includes(l.id) !== unsolved) &&
      (category === "All" || category === l.category),
  );

  const props = { saved, done, toggle };
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <div className="wrap">
          <a href="#explore" className="logo">
            <img src={import.meta.env.BASE_URL + "logo.svg"} alt="" />
            HowItWorks
          </a>
          <nav>
            {[
              ["explore", "Explore", Compass],
              ["saved", "Saved", Bookmark],
              ["progress", "Progress", ChartNoAxesColumn],
            ].map(([key, title, Icon]) => (
              <a
                key={String(key)}
                aria-current={route === key ? "page" : undefined}
                href={"#" + String(key)}
              >
                <Icon />
                {String(title)}
              </a>
            ))}
            <GlobalSearch />
          </nav>
          <button title="Toggle theme" onClick={() => theme(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            className="random"
            onClick={() => {
              const others = lessons.filter((l) => l !== item);
              location.hash =
                others[Math.floor(Math.random() * others.length)].id;
            }}
          >
            <Shuffle /> Surprise me
          </button>
        </div>
      </header>
      <main
        ref={main}
        id="main-content"
        className="wrap"
        tabIndex={-1}
        aria-labelledby="main-title"
      >
        {item ? (
          <>
            <div className="heading">
              <a href="#explore">
                <ArrowLeft /> All topics
              </a>
              <Save
                title={item.title}
                saved={saved.includes(id)}
                toggle={() => toggle(id)}
              />
            </div>
            <Player
              key={hash}
              item={item}
              nextQuiz={nextUnsolved(item, done)}
              complete={() => {
                if (!done.includes(id)) finish([...done, id]);
              }}
            />
            <h2>Keep exploring</h2>
            <Cards items={relatedLessons(item)} {...props} />
          </>
        ) : (
          <>
            {!library && <Feature />}
            <section>
              <div className="heading catalog">
                <CatalogHeading id="main-title" className="catalog-title">
                  {catalogTitle}
                </CatalogHeading>
                <label className="search">
                  <Search />
                  <input
                    type="search"
                    placeholder="Search topics..."
                    aria-label="Search topics"
                    value={query}
                    onChange={(e) => updateFilters(e.target.value, category)}
                  />
                </label>
              </div>
              {id === "progress" && (
                <div className="quiz-progress">
                  <div>
                    {done.length} of {lessons.length} quizzes solved
                    <progress
                      aria-label="Quizzes solved"
                      value={done.length}
                      max={lessons.length}
                    />
                  </div>
                  <div
                    className="filters"
                    role="group"
                    aria-label="Quiz status"
                  >
                    <button
                      aria-pressed={!unsolved}
                      onClick={() => updateFilters(query, category, false)}
                    >
                      Solved
                    </button>
                    <button
                      aria-pressed={unsolved}
                      onClick={() => updateFilters(query, category, true)}
                    >
                      Unsolved
                    </button>
                  </div>
                </div>
              )}
              <div
                className="filters"
                role="group"
                aria-label="Filter by category"
              >
                {categories.map((c) => (
                  <button
                    key={c}
                    aria-pressed={category === c}
                    onClick={() => updateFilters(query, c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {items.length ? (
                <Cards
                  {...props}
                  atTopLevel={library}
                  items={
                    !library && !query && category === "All"
                      ? [...items.slice(1), ...items.slice(0, 1)]
                      : items
                  }
                />
              ) : (
                <div className="empty">
                  {query || category !== "All" ? (
                    <button onClick={() => updateFilters("", "All")}>
                      No results · Clear filters
                    </button>
                  ) : unsolved ? (
                    <button onClick={() => updateFilters("", "All", false)}>
                      All quizzes solved · Review topics
                    </button>
                  ) : (
                    <a href="#explore">
                      {id === "saved"
                        ? "Bookmark a topic to save it here"
                        : "Solve a quiz to track your progress"}
                      <ChevronRight />
                    </a>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="wrap">
        Don’t just read about it. See how it works.
        <a href="https://github.com/ChaimaaAouloul/HowItWorks">
          GitHub <ExternalLink />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
