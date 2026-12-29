import { test, expect } from "@playwright/test";
import { lessons } from "../src/lessons";
test("browse, save, search and discover", async ({ page }, info) => {
  await page.goto("./");
  await expect(page.locator("article")).toHaveCount(lessons.length);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath("home.png") });
  await page.getByLabel("Play preview").click();
  await page.getByLabel("Pause preview").click();
  await page.getByRole("button", { name: "Space", exact: true }).click();
  await expect(page.locator("article").first()).toContainText("Orbits");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox").fill("lungs diaphragm");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByLabel("Bookmark").click();
  await page.getByText("Saved", { exact: true }).click();
  await page.reload();
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByLabel("Remove bookmark").click();
  await page.getByTitle("Toggle theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByText("Surprise me").click();
  await expect(page.locator(".stage")).toBeVisible();
});
for (const item of lessons) {
  test(item.id, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("./#" + item.id);
    await expect(page.locator("h1")).toHaveText(item.title);
    await expect(page.getByLabel("Play", { exact: true })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath("lesson.png") });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByLabel("Play", { exact: true }).click();
    await expect
      .poll(() => page.getByLabel("Timeline").inputValue())
      .not.toBe("0");
    await page.getByLabel("Pause", { exact: true }).click();
    await page.getByLabel("Speed", { exact: true }).selectOption("2");
    await page.getByLabel("Replay").click();
    for (const step of await page.locator(".steps button").all()) {
      await step.click();
      await expect(step).toHaveAttribute("aria-pressed", "true");
    }
    await page.locator(".parameter input").press("Home");
    await page.getByLabel("Timeline").press("Home");
    const download = page.waitForEvent("download");
    await page.getByText("Diagram", { exact: true }).click();
    expect((await download).suggestedFilename()).toBe(item.id + ".svg");
    await page.locator("summary").click();
    await expect(page.locator("details p")).toBeVisible();
    await page.getByRole("button", { name: item.quiz[2], exact: true }).click();
    await expect(page.getByText("Try again.")).toBeVisible();
    await page.getByRole("button", { name: item.quiz[1], exact: true }).click();
    await page.getByText("Progress", { exact: true }).click();
    await expect(page.getByText("Your progress")).toBeVisible();
    await expect(page.locator("article")).toContainText(item.title);
    expect(errors).toEqual([]);
  });
}
test("export real image files and copy parameterized quiz links", async ({
  page,
  context,
}, info) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#gears?p=9");
  await page.getByLabel("Share quiz").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "#gears?p=9&quiz=1",
  );
  await page.getByText("Share", { exact: true }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
    /#gears\?p=9&at=0$/,
  );
  for (const [button, file] of [
    ["Fact card", "gears-fact.png"],
    ["GIF", "gears.gif"],
  ]) {
    const pending = page.waitForEvent("download");
    await page.getByText(button, { exact: true }).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(file);
    await download.saveAs(info.outputPath(file));
  }
});
test("share a stopped turbine at zero flow", async ({ page }) => {
  await page.goto("./#dam?p=0");
  await expect(page.locator(".parameter input")).toHaveValue("0");
  await expect(page.locator(".stage text").first()).toHaveText("0 kW");
});
test("rotate and explode the gear assembly", async ({ page }) => {
  await page.goto("./#gears");
  await page.getByText("3D model", { exact: true }).click();
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  const before = await canvas.screenshot();
  const { width, height } = (await canvas.boundingBox())!;
  await canvas.dragTo(canvas, {
    sourcePosition: { x: width / 2, y: height / 2 },
    targetPosition: { x: width / 2, y: height * 0.82 },
  });
  await page.mouse.wheel(0, -300);
  await page.getByLabel("Exploded view").press("End");
  await expect(page.getByLabel("Exploded view")).toHaveValue("80");
  await expect
    .poll(async () => !(await canvas.screenshot()).equals(before))
    .toBe(true);
  await page.getByText("Reset view").click();
  await expect(page.getByLabel("Exploded view")).toHaveValue("0");
  await expect
    .poll(async () => (await canvas.screenshot()).equals(before))
    .toBe(true);
  await page.getByText("2D diagram").click();
  await expect(page.locator(".stage")).toBeVisible();
});
test("search from a lesson by keyboard and from saved topics by touch", async ({
  page,
}) => {
  await page.goto("./#gears");
  await expect(page.locator("h1")).toHaveText("Gears");
  await page.keyboard.press("/");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const search = dialog.getByRole("searchbox");
  await search.fill("focal lens");
  await expect(
    dialog.getByRole("link", { name: /Refracting telescopes/ }),
  ).toBeVisible();
  await search.fill("camera focal lens");
  await expect(dialog.getByRole("link")).toHaveCount(1);
  await search.press("Enter");
  await expect(page.locator("h1")).toHaveText("Cameras");
  await page.getByText("Saved", { exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Saved topics" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Search all topics" }).click();
  await search.fill("zzzzmissing");
  await expect(dialog.getByRole("status")).toContainText("No matching");
  await search.fill("pendulum");
  await dialog.getByRole("link", { name: /Pendulums/ }).click();
  await expect(page.locator("h1")).toHaveText("Pendulums");
});

test("share a paused hydraulic lift and recover its force and travel", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#lift?p=4");
  await page.getByLabel("Speed", { exact: true }).selectOption("0.5");
  await page.locator(".steps button").last().click();
  await page.getByText("Share", { exact: true }).click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto("./#lift?p=1");
  await expect(page.locator(".stage")).toContainText("100 N → 100 N");
  await page.goto(link);
  await expect(page.locator(".steps button").last()).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByLabel("Speed", { exact: true })).toHaveValue("0.5");
  await expect(page.locator(".stage")).toContainText("100 N → 400 N");
  await expect(page.locator(".stage")).toContainText("10 → 2.5 cm");
  await expect(page.getByLabel("Play", { exact: true })).toBeVisible();
});

test("skip the header without changing lessons", async ({ page }) => {
  await page.goto("./#gears");
  await expect(page.locator("h1")).toHaveText("Gears");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "Gears", exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#gears$/);
});

test("friction changes from static to kinetic just past the limit", async ({
  page,
}) => {
  await page.goto("./#friction?p=100&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("At rest");
  await expect(stage).toContainText("Push 50.0 N · Friction 50.0 N");
  await page.getByLabel("Timeline").press("ArrowRight");
  await expect(stage).toContainText("Sliding");
  await expect(stage).toContainText("Push 50.1 N · Friction 30.0 N");
  await page.locator(".parameter input").press("Home");
  await expect(stage).toContainText("At rest");
  await expect(stage).toContainText("Push 0.0 N · Friction 0.0 N");
});

test("search ranks titles first and supports result navigation by arrow keys", async ({
  page,
}) => {
  await page.goto("./#orbit");
  await expect(page.locator("h1")).toHaveText("Orbits");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  const field = dialog.getByRole("searchbox");
  await field.fill("pendulum");
  await field.press("ArrowDown");
  const top = dialog.getByRole("link").first();
  await expect(top).toHaveText("PendulumsPhysics");
  await expect(top).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(field).toBeFocused();
  await field.press("Enter");
  await expect(page.locator("h1")).toHaveText("Pendulums");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  const allTopics = page.getByRole("link", { name: "All topics" });
  await expect(allTopics).toBeFocused();
  await allTopics.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const filter = page.getByRole("searchbox", { name: "Search topics" });
  await filter.pressSequentially("gear");
  await expect(filter).toBeFocused();
});

test("cancel and retry a portrait video export", async ({ page }, info) => {
  await page.goto("./#hearing?p=4&speed=0.25");
  const video = page.getByRole("button", { name: "Vertical video" });
  await video.click();
  const progress = page.getByRole("progressbar", { name: "Video recorded" });
  await expect
    .poll(async () => Number(await progress.getAttribute("value")))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Cancel video" }).click();
  await expect(progress).toBeHidden();
  await expect(page.locator(".actions").getByRole("status")).toHaveText(
    "Video canceled",
  );
  await page.getByRole("combobox", { name: "Speed" }).selectOption("2");
  const pending = page.waitForEvent("download");
  await video.click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/^hearing\.(webm|mp4)$/);
  await download.saveAs(info.outputPath(download.suggestedFilename()));
  await expect(video).toBeEnabled();
});

test("a bridge distributes a truck load between the supports", async ({
  page,
}) => {
  await page.goto("./#bridge?p=10&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage.getByText("49.1 kN", { exact: true })).toHaveCount(2);
  await page.getByLabel("Timeline").press("Home");
  await expect(stage.getByText("98.1 kN", { exact: true })).toBeVisible();
  await expect(stage.getByText("0.0 kN", { exact: true })).toBeVisible();
});

test("recover from an unavailable 3D module after a deployment", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(
    "**/GearModel-*.js",
    (route) => route.fulfill({ status: 404, body: "Missing" }),
    { times: 1 },
  );
  await page.goto("./#gears?p=7&at=0.25");
  await page.getByText("3D model", { exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("couldn’t load");
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByText("2D diagram", { exact: true }).click();
  await expect(page.locator(".stage")).toBeVisible();
  await page.getByText("3D model", { exact: true }).click();
  await page.getByText("Reload lesson").click();
  await expect(page).toHaveURL(/refresh=\d+#gears\?p=7&at=0.25/);
  await expect(page.locator(".parameter input")).toHaveValue("7");
  await page.getByText("3D model", { exact: true }).click();
  await expect(page.locator("canvas")).toBeVisible();
  expect(errors).toEqual([]);
});

test("a shorter eyepiece increases angular magnification", async ({ page }) => {
  await page.goto("./#telescope?p=60&at=0.8");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("60 mm · 3.0×");
  await page.getByLabel("Eyepiece focal length").press("Home");
  await expect(stage).toContainText("20 mm · 9.0×");
});

test("selecting a step brings its illustration back into view", async ({
  page,
}) => {
  await page.goto("./#hearing");
  const step = page.locator(".steps button").last();
  await step.evaluate((button) => button.scrollIntoView());
  await step.click();
  await expect(step).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".stage")).toBeInViewport({ ratio: 0.99 });
});

test("microphone voltage changes sign and vanishes at a turning point", async ({
  page,
}) => {
  const stage = page.locator(".stage");
  await page.goto("./#microphone?p=100&at=0.125");
  await expect(stage.getByText("0% of peak", { exact: true })).toBeVisible();
  await page.getByLabel("Timeline").press("Home");
  await expect(stage.getByText("100% of peak", { exact: true })).toBeVisible();
  await page.goto("./#microphone?p=100&at=0.25");
  await page.reload();
  await expect(stage.getByText("-100% of peak", { exact: true })).toBeVisible();
  await page.getByLabel("Vibration amplitude").press("Home");
  await expect(stage.getByText("0% of peak", { exact: true })).toBeVisible();
});

test("motor torque falls to zero and recovers after commutation", async ({
  page,
}) => {
  await page.goto("./#motor?p=10&at=0.2");
  const steps = page.locator(".steps button");
  for (const [i, torque] of ["50.0", "0.0", "50.0"].entries()) {
    await steps.nth(i).click();
    await expect(steps.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.locator(".stage").getByText(torque + " mN·m", { exact: true }),
    ).toBeVisible();
  }
});

test("zipper reaches its selected travel and reverses", async ({ page }) => {
  await page.goto("./#zipper?p=290&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("290 mm");
  await page.getByLabel("Maximum travel").press("Home");
  await expect(stage).toContainText("50 mm");
  await page.locator(".steps button").last().click();
  await expect(stage).toContainText("17 mm");
  await expect(stage).toContainText("Wedge");
});

test("recover older progress and sync bookmarks across tabs", async ({
  page,
  context,
}) => {
  await page.goto("./");
  await page.evaluate(() => {
    localStorage.setItem("done", JSON.stringify(["waves", "waves", "unknown"]));
    localStorage.setItem("saved", JSON.stringify({ other: true }));
    localStorage.setItem("dark", "true");
  });
  await page.goto("./#progress");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page.locator("progress")).toHaveAttribute("value", "1");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const other = await context.newPage();
  await other.goto("./#saved");
  await expect(
    other.getByText("Bookmark a topic to save it here"),
  ).toBeVisible();
  await page.getByLabel("Bookmark").click();
  await expect(other.locator("article")).toHaveCount(1);
  await other.getByLabel("Remove bookmark").click();
  await expect(
    page.getByLabel("Bookmark Traveling waves", { exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("saved"))).toBe(
    '{"other":true}',
  );
});

test("catalog filters survive reload and Back from a lesson", async ({
  page,
}) => {
  await page.goto("./#explore");
  await page.getByRole("button", { name: "Physics", exact: true }).click();
  const search = page.getByRole("searchbox");
  await search.fill("refracting telescope");
  await expect(page).toHaveURL(
    /#explore\?category=Physics&q=refracting\+telescope$/,
  );
  await page.reload();
  await page
    .getByRole("button", {
      name: "Bookmark Refracting telescopes",
      exact: true,
    })
    .click();
  await page.locator("article a").click();
  await expect(page.locator("h1")).toHaveText("Refracting telescopes");
  await page.goBack();
  await expect(search).toHaveValue("refracting telescope");
  await expect(
    page.getByRole("button", { name: "Physics", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await search.fill("nothing here & more?");
  await page.getByText("No results · Clear filters").click();
  await expect(page).toHaveURL(/#explore$/);
  await expect(page.locator("article")).toHaveCount(lessons.length);
});

test("earthquake arrival gap increases with station distance", async ({
  page,
}) => {
  await page.goto("./#earthquake?p=30&at=0.4");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Gap · 4.0 s");
  await page.getByLabel("Station distance").press("End");
  await expect(stage).toContainText("P · 30.0 s");
  await expect(stage).toContainText("S · 50.0 s");
  await expect(stage).toContainText("Gap · 20.0 s");
});

test("paper dryer conserves dry fiber mass", async ({ page }) => {
  await page.goto("./#papermaking?p=50&at=0.8");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("90.0 g");
  await page.getByLabel("Water after pressing").press("Home");
  await expect(stage).toContainText("72.7 g");
  await page.getByLabel("Water after pressing").press("End");
  await expect(stage).toContainText("171.4 g");
});

test("discard an interrupted recording when the device sleeps", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const now = Date.now;
    const start = MediaRecorder.prototype.start;
    MediaRecorder.prototype.start = function (timeslice) {
      start.call(this, timeslice);
      setTimeout(() => {
        Date.now = () => now() + 5000;
      }, 100);
    };
  });
  const downloads: string[] = [];
  page.on("download", (download) =>
    downloads.push(download.suggestedFilename()),
  );
  await page.goto("./#lift?speed=0.25");
  const button = page.getByRole("button", { name: "Vertical video" });
  await button.click();
  await expect(page.locator(".actions").getByRole("status")).toContainText(
    "Recording interrupted",
  );
  await expect(button).toBeEnabled();
  expect(downloads).toEqual([]);
});

test("refraction preserves normal incidence and bends oblique rays toward the normal", async ({
  page,
}) => {
  await page.goto("./#refraction?p=30&at=0.3");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Water · 22.0°");
  const angle = page.locator(".parameter input");
  await angle.press("Home");
  await expect(stage).toContainText("Water · 0.0°");
  await angle.press("End");
  await expect(stage).toContainText("Water · 47.6°");
});

test("keyboard users can read the current step, component and parameter units", async ({
  page,
}) => {
  await page.goto("./#toilet?at=0&p=5");
  const timeline = page.getByRole("slider", { name: "Timeline" });
  await expect(timeline).toHaveAttribute(
    "aria-valuetext",
    "Step 1 of 3, Seal the drain, 0%",
  );
  await page.locator(".steps button").nth(1).click();
  await expect(timeline).toHaveAttribute(
    "aria-valuetext",
    "Step 2 of 3, Start a siphon, 53%",
  );
  await expect(page.locator(".stage > svg")).toHaveAccessibleDescription(
    /Trapway.*water fills/,
  );
  await timeline.press("End");
  await expect(timeline).toHaveAttribute(
    "aria-valuetext",
    /Step 3 of 3, Refill and stop/,
  );
  const water = page.getByRole("slider", {
    name: "Water per flush",
    exact: true,
  });
  await water.press("Home");
  await expect(water).toHaveAttribute("aria-valuetext", "4 L");
  await water.press("End");
  await expect(water).toHaveAttribute("aria-valuetext", "6 L");
});

test("piston pump valves alternate and swept volume scales with stroke", async ({
  page,
}) => {
  await page.goto("./#pump?p=50&at=0.25");
  const stage = page.locator(".stage");
  const balls = stage.locator('circle[r="14"]');
  await expect(stage).toContainText("62.8 mL per cycle");
  await expect(balls.first()).toHaveAttribute("cy", "-9");
  await expect(balls.last()).toHaveAttribute("cy", "-28");
  await page.locator(".steps button").nth(1).click();
  await expect(balls.last()).toHaveAttribute("cy", "-9");
  await page.locator(".steps button").last().click();
  await expect(balls.first()).toHaveAttribute("cy", "-28");
  await page.getByLabel("Stroke length").press("Home");
  await expect(stage).toContainText("12.6 mL per cycle");
  await page.getByLabel("Stroke length").press("End");
  await expect(stage).toContainText("75.4 mL per cycle");
});

test("matching oxygen pressures stop net oxygen transfer while carbon dioxide still crosses", async ({
  page,
}) => {
  await page.goto("./#alveoli?p=100&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("60 mmHg");
  const oxygen = stage.locator('circle[cx="-5"]');
  const carbon = stage.locator('circle[cx="-10"]');
  await expect(oxygen).toHaveCount(6);
  await page.getByLabel("Air sac oxygen pressure").press("Home");
  await expect(stage).toContainText("· 0 mmHg");
  await expect(oxygen).toHaveCount(0);
  await expect(carbon).toHaveCount(2);
});

test("railway switch routes share the approach and diverge after the blades", async ({
  page,
}) => {
  await page.goto("./#turnout?p=2&at=0");
  const route = page.getByRole("slider", { name: "Route" });
  await expect(route).toHaveAttribute("aria-valuetext", "Branch");
  const stage = page.locator(".stage");
  const axle = stage.locator('g[transform^="translate"]:has(> rect)');
  await expect(axle).toHaveAttribute("transform", "translate(30 114)");
  await page.getByLabel("Timeline").press("End");
  await expect(stage).toContainText("2 · Branch");
  await expect(axle).toHaveAttribute("transform", / 210\./);
  await route.press("Home");
  await expect(route).toHaveAttribute("aria-valuetext", "Straight");
  await expect(stage).toContainText("1 · Straight");
  await expect(axle).toHaveAttribute("transform", / 114\)/);
});

test("both search boxes understand common names and how-it-works questions", async ({
  page,
}) => {
  await page.goto("./#explore");
  const catalog = page.getByRole("searchbox");
  await catalog.fill("How does a bike work?");
  await expect(page.locator("article h3").first()).toHaveText("Bicycle gears");
  await catalog.fill("Snell's law");
  await expect(page.locator("article h3").first()).toHaveText(
    "Light entering water",
  );
  await catalog.fill("four-stroke petrol");
  await expect(page.locator("article h3").first()).toHaveText("Car engines");
  await page.getByRole("button", { name: "Search all topics" }).click();
  const global = page.getByRole("dialog").getByRole("searchbox");
  await global.fill("How do railroad switches work?");
  await global.press("Enter");
  await expect(page.locator("h1")).toHaveText("Railway switches");
});

test("vacuum fan keeps spinning as bag resistance reduces relative airflow", async ({
  page,
}) => {
  await page.goto("./#vacuum?p=1&at=0.7");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("100% of baseline");
  const fan = stage.locator('g[transform^="translate(307 115)"]');
  const angle = await fan.getAttribute("transform");
  await page.getByRole("slider", { name: "Bag resistance" }).press("End");
  await expect(stage).toContainText("17% of baseline");
  await expect(fan).toHaveAttribute("transform", angle!);
  await page.getByLabel("Timeline").press("ArrowRight");
  await expect(fan).not.toHaveAttribute("transform", angle!);
});

test("video export is hidden when the browser cannot encode a supported format", async ({
  page,
}) => {
  await page.addInitScript(() => {
    MediaRecorder.isTypeSupported = () => false;
  });
  await page.goto("./#vacuum");
  await expect(
    page.getByRole("button", { name: "Vertical video", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "GIF", exact: true }),
  ).toBeVisible();
});

test("refrigerator releases the heat it removes plus compressor work", async ({
  page,
}) => {
  await page.goto("./#fridge?p=3");
  const stage = page.locator(".stage");
  const removed = page.getByRole("slider", { name: "Heat removed" });
  await expect(stage).toContainText("3 kJ removed + 1 kJ work = 4 kJ released");
  await removed.press("Home");
  await expect(stage).toContainText("1 kJ removed + 1 kJ work = 2 kJ released");
  await removed.press("End");
  await expect(stage).toContainText("5 kJ removed + 1 kJ work = 6 kJ released");
  await page.getByRole("button", { name: /drop the pressure/i }).click();
  await expect(stage.locator("svg").first()).toHaveAccessibleDescription(
    /Expansion valve.*pressure drops/i,
  );
});

test("suspension cable pull falls as sag increases", async ({ page }) => {
  await page.goto("./#suspension?p=10&at=0.55");
  const stage = page.locator(".stage");
  const sag = page.getByRole("slider", { name: "Cable sag" });
  await expect(stage).toContainText("10000 kN");
  await sag.press("End");
  await expect(stage).toContainText("2500 kN");
  await page.getByLabel("Timeline").press("Home");
  await expect(stage.locator("svg").first()).toHaveAccessibleDescription(
    /Deck.*weight/i,
  );
});

test("arm muscles alternate as the forearm bends and straightens", async ({
  page,
}) => {
  await page.goto("./#muscles?p=90&at=0.2");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Biceps flex · 54° bend");
  await page.getByRole("slider", { name: "Maximum bend" }).press("End");
  await expect(stage).toContainText("Biceps flex · 72° bend");
  await page.getByRole("button", { name: /pause at the bend/i }).click();
  await expect(stage).toContainText("Hold · 120° bend");
  await page.getByRole("button", { name: /extend the elbow/i }).click();
  await expect(stage).toContainText("Triceps extend · 72° bend");
  await expect(stage.locator("svg").first()).toHaveAccessibleDescription(
    /Triceps.*cannot push/i,
  );
});

test("shared quizzes focus the question and pause offscreen playback", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./#muscles?p=90&quiz=1");
  const quiz = page.getByRole("group", { name: "Quick quiz" });
  await expect(quiz).toBeFocused();
  await expect(quiz).toHaveAccessibleDescription(/Which muscle can straighten/);
  await expect(quiz).toBeInViewport({ ratio: 0.9 });
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Share quiz")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(quiz.getByRole("button").nth(1)).toBeFocused();
});

test("glass stops transmitting a ray between 41 and 42 degrees", async ({
  page,
}) => {
  await page.goto("./#reflection?p=41&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Critical angle · 41.81°");
  await expect(stage).toContainText("Refracted · 79.8°");
  const angle = page.getByRole("slider", { name: "Angle in glass" });
  await angle.press("ArrowRight");
  await expect(stage).toContainText("No escaping beam");
  await expect(stage).not.toContainText("Refracted ·");
  await angle.press("End");
  await expect(stage).toContainText("No escaping beam");
  await angle.press("Home");
  await expect(stage).toContainText("Refracted · 1.5°");
});

test("component labels clear the live readings at each step", async ({
  page,
}) => {
  for (const id of [
    "fridge",
    "muscles",
    "suspension",
    "reflection",
    "touchscreen",
  ]) {
    await page.goto("./#" + id + "?at=0");
    const steps = page.locator(".steps button");
    await expect(steps.first()).toBeVisible();
    for (const step of await steps.all()) {
      await step.click();
      const overlap = await page
        .locator(".stage svg")
        .first()
        .evaluate((svg) => {
          const label = svg
            .querySelector(":scope > g:last-child rect")!
            .getBoundingClientRect();
          return Array.from(svg.querySelectorAll("text"))
            .slice(0, -1)
            .filter((text) => {
              const box = text.getBoundingClientRect();
              return (
                box.left < label.right &&
                box.right > label.left &&
                box.top < label.bottom &&
                box.bottom > label.top
              );
            })
            .map((text) => text.textContent);
        });
      expect(overlap, id).toEqual([]);
    }
  }
});

test("a selected pocket expands during oven spring and stops as the crumb sets", async ({
  page,
}) => {
  await page.goto("./#bread?p=1&at=0");
  const stage = page.locator(".stage");
  const pocket = stage.locator("ellipse").first();
  const before = Number(await pocket.getAttribute("ry"));
  await page.getByRole("button", { name: /Watch oven spring/i }).click();
  expect(Number(await pocket.getAttribute("ry"))).toBeGreaterThan(before);
  await page.getByRole("button", { name: /Set the crumb/i }).click();
  const after = await pocket.getAttribute("ry");
  await page.getByLabel("Timeline").press("End");
  await expect(pocket).toHaveAttribute("ry", after!);
  await page.getByRole("slider", { name: "Tracked pocket" }).press("End");
  await expect(stage).toContainText("Pocket 12");
});

test("Doppler shift vanishes at rest and increases ahead of a moving source", async ({
  page,
}) => {
  await page.goto("./#doppler?p=0&at=0.5");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Left · 440 Hz");
  await expect(stage).toContainText("Right · 440 Hz");
  const speed = page.getByRole("slider", { name: "Source speed" });
  await speed.press("End");
  await expect(stage).toContainText("Left · 341 Hz");
  await expect(stage).toContainText("Right · 621 Hz");
  await expect(stage).toContainText("Tone · 440 Hz");
  const fronts = stage.locator("circle[cy='135']");
  await expect(fronts.nth(1)).toHaveAttribute("cx", "203");
  await expect(fronts.nth(2)).toHaveAttribute("cx", "196");
});

test("clock hands move continuously at a twelve-to-one ratio", async ({
  page,
}) => {
  await page.goto("./#clock?p=2&at=0.125");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("3:30");
  await expect(stage.locator('[data-hand="hour"]')).toHaveAttribute(
    "transform",
    "rotate(105)",
  );
  await expect(stage.locator('[data-hand="minute"]')).toHaveAttribute(
    "transform",
    "rotate(540)",
  );
  await page.getByRole("slider", { name: "Starting hour" }).press("End");
  await expect(stage).toContainText("1:30");
});

test("settled flocs stay below the outlet as fine specks reach the sand", async ({
  page,
}) => {
  await page.goto("./#treatment?p=1&at=0.1");
  const stage = page.locator(".stage");
  const flocs = stage.locator("[data-floc]");
  await expect(flocs).toHaveCount(1);
  await page.getByRole("slider", { name: "Clumps formed" }).press("End");
  await expect(flocs).toHaveCount(6);
  await expect(flocs.first()).toHaveAttribute(
    "transform",
    "translate(121 105)",
  );
  await page.locator(".steps button").last().click();
  for (const floc of await flocs.all())
    await expect(floc).toHaveAttribute("transform", / 210\)$/);
  await expect(stage.locator('[data-speck="0"]')).toHaveAttribute("cy", "162");
  await expect(stage.locator('[data-speck="1"]')).toHaveAttribute("cy", "170");
});

test("a steeper prism separates violet from red while parallel faces send both straight", async ({
  page,
}) => {
  await page.goto("./#prism?p=0&at=0.8");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("Red · 0.0°");
  await expect(stage).toContainText("Violet · 0.0°");
  await page.getByRole("slider", { name: "Wedge angle" }).press("End");
  await expect(stage).toContainText("Red · 29.7°");
  await expect(stage).toContainText("Violet · 32.1°");
});

test("a canal lock raises a boat with a closed lower gate", async ({
  page,
}) => {
  await page.goto("./#lock?p=3&at=0.3");
  const stage = page.locator(".stage");
  const boat = stage.locator("[data-boat]");
  const upper = stage.locator('[data-gate="upper"]');
  await expect(boat).toHaveAttribute("transform", "translate(203 192)");
  await page.locator(".steps button").nth(1).click();
  await expect(boat).toHaveAttribute("transform", "translate(203 160.5)");
  await expect(stage.locator('[data-gate="lower"]')).toHaveAttribute(
    "data-open",
    "false",
  );
  await expect(upper).toHaveAttribute("data-open", "false");
  await page.getByRole("slider", { name: "Height difference" }).press("End");
  await expect(boat).toHaveAttribute("transform", "translate(203 139.5)");
  await page.locator(".steps button").last().click();
  await expect(boat).toHaveAttribute("transform", / 87\)$/);
  await expect(upper).toHaveAttribute("data-open", "true");
});

test("search prefers a word starting with lock over the middle of clock", async ({
  page,
}) => {
  await page.goto("./#explore");
  await page.getByRole("searchbox").fill("lock");
  await expect(page.locator("article h3").first()).toHaveText("Canal locks");
  await page.getByRole("button", { name: "Search all topics" }).click();
  const field = page.getByRole("dialog").getByRole("searchbox");
  await field.fill("How does a lock work?");
  await field.press("Enter");
  await expect(page.locator("h1")).toHaveText("Canal locks");
});

test("water tower gauge depends on depth and stays steady along a horizontal pipe", async ({
  page,
}) => {
  await page.goto("./#tower?p=20&at=0");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("0.0 kPa");
  await page.locator(".steps button").nth(1).click();
  await expect(stage).toContainText("147.2 kPa");
  await page.locator(".steps button").last().click();
  await expect(stage).toContainText("196.2 kPa");
  await page.getByRole("slider", { name: "Surface above tap" }).press("End");
  await expect(stage).toContainText("392.4 kPa");
  await page.goto("./#tower?p=40&at=0.7");
  await expect(stage).toContainText("392.4 kPa");
});

test("accessible descriptions include readings after changing parameters", async ({
  page,
}) => {
  const diagram = page.locator(".stage > svg");
  await page.goto("./#tower?p=20&at=0.8");
  await expect(diagram).toHaveAccessibleDescription(/196.2 kilopascals/);
  await page.locator(".parameter input").press("End");
  await expect(diagram).toHaveAccessibleDescription(/392.4 kilopascals/);
  await page.goto("./#doppler?p=100&at=0.5");
  await expect(diagram).toHaveAccessibleDescription(/341 hertz.*621 hertz/);
  await page.goto("./#prism?p=32&at=0.8");
  await expect(diagram).toHaveAccessibleDescription(
    /29.7 degrees.*32.1 degrees/,
  );
  await page.goto("./#reflection?p=41&at=0.5");
  await expect(diagram).toHaveAccessibleDescription(/79.8 degrees/);
  await page.locator(".parameter input").press("ArrowRight");
  await expect(diagram).toHaveAccessibleDescription(/No light beam escapes/);
});

test("digestion releases single glucose units before absorption", async ({
  page,
}) => {
  await page.goto("./#digestion?at=0&p=8");
  const stage = page.locator(".stage");
  const bonds = stage.locator("[data-chain] path");
  await expect(bonds).toHaveCount(7);
  await page.goto("./#digestion?at=0.3&p=8");
  await expect(bonds).toHaveCount(4);
  await page.locator(".steps button").nth(1).click();
  await expect(bonds).toHaveCount(0);
  await expect(stage.locator('[data-unit="8"]')).toHaveAttribute("cy", "121");
  await page.locator(".steps button").last().click();
  expect(
    Number(await stage.locator('[data-unit="8"]').getAttribute("cy")),
  ).toBeGreaterThan(204);
  await page.locator(".parameter input").press("Home");
  await expect(stage.locator('[data-unit="1"]')).toHaveAttribute(
    "stroke-width",
    "3",
  );
});

test("eye accommodation puts light from near objects in focus on the retina", async ({
  page,
}) => {
  await page.goto("./#vision?p=25&at=0.15");
  const stage = page.locator(".stage");
  await expect(stage).toContainText("58.8 diopters");
  await expect(stage).toContainText("1.24 mm behind retina");
  await page.locator(".steps button").last().click();
  await expect(stage).toContainText("62.8 diopters");
  await expect(stage).toContainText("Focus on retina");
  await page.locator(".parameter input").press("End");
  await expect(stage).toContainText("59.3 diopters");
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /Focused on the retina/,
  );
});

test("the washer drop leaves the drum and drains while rim acceleration scales with speed squared", async ({
  page,
}) => {
  await page.goto("./#washer?p=400&at=0.15");
  const stage = page.locator(".stage");
  const drop = stage.locator("[data-drop]");
  const radius = async () =>
    Math.hypot(
      Number(await drop.getAttribute("cx")) - 194,
      Number(await drop.getAttribute("cy")) - 115,
    );
  await expect(stage).toContainText("44.7 × gravity");
  expect(await radius()).toBeLessThan(68);
  await page.locator(".steps button").nth(1).click();
  const slowRadius = await radius();
  expect(slowRadius).toBeGreaterThan(68);
  const slider = page.locator(".parameter input");
  await slider.press("End");
  expect(await radius()).toBeGreaterThan(slowRadius);
  expect(await radius()).toBeLessThan(87);
  await page.locator(".steps button").last().click();
  await expect(drop).toHaveAttribute("cy", "224");
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /402.4 times standard gravity/,
  );
});

test("transformer voltage follows the turns ratio and vanishes at peak flux", async ({
  page,
}) => {
  await page.goto("./#transformer?p=12&at=0.25");
  const stage = page.locator(".stage");
  const diagram = stage.locator("svg");
  await expect(stage.locator('[data-turn="input"]')).toHaveCount(6);
  await expect(stage.locator('[data-turn="output"]')).toHaveCount(12);
  await expect(diagram).toHaveAccessibleDescription(
    /Input 12.0 volts. Output 24.0 volts/,
  );
  await page.locator(".steps button").nth(1).click();
  await expect(diagram).toHaveAccessibleDescription(
    /Output 0.0 volts. Magnetic flux -100 percent/,
  );
  await page.locator(".steps button").last().click();
  await expect(stage).toContainText("Out -24.0 V");
  await page.locator(".parameter input").press("Home");
  await expect(stage.locator('[data-turn="output"]')).toHaveCount(2);
  await expect(stage).toContainText("Out -4.0 V");
  await expect(stage).toContainText("Step down");
});

test("unsolved quizzes keep category and search on return from a lesson", async ({
  page,
}) => {
  await page.goto("./#progress");
  const unsolved = page.getByRole("button", { name: "Unsolved", exact: true });
  await unsolved.click();
  await expect(page.locator("article")).toHaveCount(lessons.length);
  await page
    .getByRole("button", { name: "Infrastructure", exact: true })
    .click();
  await page.getByRole("searchbox").fill("transformer");
  await page.reload();
  await expect(unsolved).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("article")).toHaveCount(1);
  await page.locator("article a").click();
  await page.getByRole("button", { name: "Twelve", exact: true }).click();
  await expect(page.getByText("Correct! Lesson completed.")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("searchbox")).toHaveValue("transformer");
  await expect(
    page.getByRole("button", { name: "Infrastructure", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("No results · Clear filters")).toBeVisible();
  await page.getByRole("button", { name: "Solved", exact: true }).click();
  await expect(page.locator("article")).toContainText(
    "Electrical transformers",
  );
  await expect(page.locator("progress")).toHaveAttribute("value", "1");
});

test("turning on reduced motion pauses the preview and lesson until the reader restarts them", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  await expect(page.getByLabel("Pause preview")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByLabel("Play preview")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.getByLabel("Play preview")).toBeVisible();
  await page.getByLabel("Play preview").click();
  await expect(page.getByLabel("Pause preview")).toBeVisible();
  await page.goto("./#washer");
  await expect(page.getByLabel("Pause", { exact: true })).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByLabel("Play", { exact: true }).click();
  await expect(page.getByLabel("Pause", { exact: true })).toBeVisible();
});

test("a thunderstorm develops a downdraft before the rising current fades", async ({
  page,
}) => {
  await page.goto("./#thunderstorm?at=0.2&p=5");
  const stage = page.locator(".stage");
  const rising = stage.locator('[data-air="up"]');
  const sinking = stage.locator('[data-air="down"]');
  await expect(rising).toBeVisible();
  await expect(sinking).toHaveCount(0);
  await expect(stage).toContainText("200 s");
  await page.locator(".steps button").nth(1).click();
  await expect(rising).toBeVisible();
  await expect(sinking).toBeVisible();
  await page.locator(".parameter input").press("End");
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /50 seconds per kilometer/,
  );
  await page.locator(".steps button").last().click();
  await expect(rising).toHaveCount(0);
  await expect(stage.locator('[data-air="out"]')).toBeVisible();
});

test("lunar phases follow the orbit while view rotation preserves illumination", async ({
  page,
}) => {
  await page.goto("./#moon?at=0.125");
  const stage = page.locator(".stage");
  const diagram = stage.locator("svg");
  await expect(diagram).toHaveAccessibleDescription(
    /Waxing crescent. About 15 percent/,
  );
  const steps = page.locator(".steps button");
  for (const [index, expected] of [
    "New Moon. About 0 percent",
    "First quarter. About 50 percent",
    "Full Moon. About 100 percent",
    "Third quarter. About 50 percent",
  ].entries()) {
    await steps.nth(index).click();
    await expect(diagram).toHaveAccessibleDescription(new RegExp(expected));
  }
  await page.locator(".parameter input").press("End");
  await expect(stage.locator("[data-sky]")).toHaveAttribute(
    "transform",
    /rotate\(180\)/,
  );
  await expect(diagram).toHaveAccessibleDescription(/50 percent.*180 degrees/);
});

test("banking increases inward acceleration and tightens a level turn at the same airspeed", async ({
  page,
}) => {
  await page.goto("./#banking?at=0.87&p=30");
  const diagram = page.locator(".stage svg");
  const bank = page.getByRole("slider", { name: /Bank angle/ });
  await expect(diagram).toHaveAccessibleDescription(
    /30 degree bank. 5\.7 meters per second squared inward acceleration. Turn radius 865 meters/,
  );
  await bank.press("Home");
  await expect(diagram).toHaveAccessibleDescription(
    /0 degree bank. 0\.0 meters per second squared inward acceleration. Straight path/,
  );
  await bank.press("End");
  await expect(diagram).toHaveAccessibleDescription(
    /60 degree bank. 17\.0 meters per second squared inward acceleration. Turn radius 288 meters/,
  );
});

test("slower water lets more particles reach the settling tank floor", async ({
  page,
}) => {
  await page.goto("./#settling?p=12&at=0.98");
  const stage = page.locator(".stage");
  const settled = stage.locator('[data-solid="settled"]');
  await expect(settled).toHaveCount(4);
  const speed = page.locator(".parameter input");
  await speed.press("End");
  await expect(settled).toHaveCount(2);
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /40 seconds. 2 of the six/,
  );
  await speed.press("Home");
  await expect(settled).toHaveCount(6);
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /200 seconds. 6 of the six/,
  );
  await page.locator(".steps button").first().click();
  await expect(settled).toHaveCount(0);
});

test("quiz practice skips solved lessons, wraps around and links to completed progress", async ({
  page,
}) => {
  const first = lessons[0];
  const last = lessons[lessons.length - 1];
  await page.addInitScript(
    (ids) => {
      localStorage.setItem("howitworks:done", JSON.stringify(ids));
    },
    lessons.slice(1, -1).map((item) => item.id),
  );
  await page.goto("./#" + last.id + "?quiz=1");
  const quiz = page.locator("#quiz");
  await quiz.getByRole("button", { name: last.quiz[2], exact: true }).click();
  await expect(quiz.getByRole("link")).toHaveCount(0);
  await quiz.getByRole("button", { name: last.quiz[1], exact: true }).click();
  const next = quiz.getByRole("link", {
    name: "Next unsolved quiz · " + first.title,
  });
  await expect(next).toHaveAttribute("href", "#" + first.id + "?quiz=1");
  await next.press("Enter");
  await expect(quiz).toBeFocused();
  await expect(quiz).toHaveAccessibleDescription(first.quiz[0]);
  await quiz.getByRole("button", { name: first.quiz[1], exact: true }).click();
  await quiz.getByRole("link", { name: /All quizzes solved/ }).click();
  await expect(page.locator("article")).toHaveCount(lessons.length);
});

test("thunder arrives when the pressure wave reaches the listener", async ({
  page,
}) => {
  await page.goto("./#thunder?p=3&at=0.5");
  const diagram = page.locator(".stage svg").first();
  await expect(diagram).toHaveAccessibleDescription(
    /8.7 seconds. Sound is still traveling/,
  );
  const distance = page.locator(".parameter input");
  await distance.press("Home");
  await expect(diagram).toHaveAccessibleDescription(/2.9 seconds/);
  await page.locator(".steps button").last().click();
  await expect(diagram).toHaveAccessibleDescription(/Thunder has arrived/);
  await distance.press("End");
  await expect(diagram).toHaveAccessibleDescription(
    /14.6 seconds. Thunder has arrived/,
  );
});

test("microwave absorbed power determines energy and temperature rise", async ({
  page,
}) => {
  await page.goto("./#microwave?p=500&at=0.5");
  const diagram = page.locator(".stage svg");
  await expect(diagram).toHaveAccessibleDescription(
    /30.0 seconds.*15000 joules.*34.4 degrees/,
  );
  const power = page.locator(".parameter input");
  await power.press("Home");
  await expect(diagram).toHaveAccessibleDescription(
    /3000 joules.*22.9 degrees/,
  );
  await power.press("End");
  await expect(diagram).toHaveAccessibleDescription(
    /24000 joules.*43.0 degrees/,
  );
  await page.getByLabel("Timeline").press("Home");
  await expect(diagram).toHaveAccessibleDescription(
    /absorbed 0 joules.*20.0 degrees/,
  );
});

test("a timed air jet separates ceramic chips and accounts for every glass piece", async ({
  page,
}) => {
  await page.goto("./#cullet?at=0.49&p=3");
  const stage = page.locator(".stage");
  await expect(stage.locator("[data-jet]")).toBeVisible();
  await page.locator(".steps button").last().click();
  const glass = stage.locator('[data-bin="glass"]');
  const ceramic = stage.locator('[data-bin="ceramic"]');
  await expect(glass).toHaveCount(5);
  await expect(ceramic).toHaveCount(3);
  const chips = page.locator(".parameter input");
  await chips.press("Home");
  await expect(glass).toHaveCount(8);
  await expect(ceramic).toHaveCount(0);
  await chips.press("End");
  await expect(glass).toHaveCount(0);
  await expect(ceramic).toHaveCount(8);
  await expect(stage.locator("svg")).toHaveAccessibleDescription(
    /0 pieces remaining/,
  );
});

test("battery internal drop grows as load resistance falls and vanishes on open circuit", async ({
  page,
}) => {
  await page.goto("./#battery?p=15&at=0.15");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Switch open. Current 0.00 amperes.*Terminal voltage 9.00/,
  );
  await page.locator(".steps button").nth(1).click();
  await expect(svg).toHaveAccessibleDescription(
    /Current 0.45 amperes. Internal drop 2.25 volts. Terminal voltage 6.75/,
  );
  const load = page.locator(".parameter input");
  await load.press("Home");
  await expect(svg).toHaveAccessibleDescription(
    /Current 0.90 amperes.*Terminal voltage 4.50/,
  );
  await load.press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Current 0.18 amperes.*Terminal voltage 8.10/,
  );
  await page.locator(".steps button").first().click();
  await expect(svg).toHaveAccessibleDescription(/Internal drop 0.00 volts/);
});

test("long waves travel twice as fast when water depth quadruples", async ({
  page,
}) => {
  await page.goto("./#ocean?p=4&at=0.5");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Wave speed 6.26 .*Wavelength 150.3 .*Period 24/,
  );
  const depth = page.locator(".parameter input");
  await depth.press("Home");
  await expect(svg).toHaveAccessibleDescription(
    /Wave speed 3.13 .*Wavelength 75.2 .*Period 24/,
  );
  await depth.press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Wave speed 9.40 .*Wavelength 225.5 .*Period 24/,
  );
});

test("a converging lens transitions from real through parallel to virtual rays", async ({
  page,
}) => {
  await page.goto("./#lens?p=6&at=0.9");
  const svg = page.locator(".stage svg");
  const distance = page.locator(".parameter input");
  await expect(svg).toHaveAccessibleDescription(
    /Real inverted image 30.0 centimeters beyond the lens. Image size 5.00/,
  );
  await distance.press("ArrowLeft");
  await expect(svg).toHaveAccessibleDescription(
    /Outgoing rays are parallel. No finite image/,
  );
  await distance.press("ArrowLeft");
  await expect(svg).toHaveAccessibleDescription(
    /Virtual upright image 20.0 centimeters before the lens. Image size 5.00/,
  );
});

test("a detention basin stores excess inflow, overflows at capacity and drains after rain", async ({
  page,
}) => {
  await page.goto("./#detention?p=40&at=0.46");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Stored 9000 liters. Inflow 40, outlet 20, overflow 20 liters per second. Total overflow 2040 liters/,
  );
  const flow = page.locator(".parameter input");
  await flow.press("Home");
  await expect(svg).toHaveAccessibleDescription(
    /Stored 0 liters. Inflow 10, outlet 10, overflow 0/,
  );
  await flow.press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Stored 9000 liters. Inflow 50, outlet 20, overflow 30/,
  );
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(
    /Stored 4200 liters. Inflow 0, outlet 20, overflow 0.*/,
  );
});

test("platelets attach at a break and fibrin then reinforces the plug", async ({
  page,
}) => {
  await page.goto("./#clot?p=66&at=0.05");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /0 of 8 illustrated platelets attached/,
  );
  await page.locator(".steps button").nth(1).click();
  await expect(svg).toHaveAccessibleDescription(
    /7 of 8 illustrated platelets attached. Fibrin mesh not shown yet/,
  );
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(
    /8 of 8 illustrated platelets attached. Fibrin mesh forming/,
  );
  await page.locator(".parameter input").press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Illustrated break width 94 units/,
  );
});

test("a tapped crossing changes the touchscreen scan and stays in sync with keyboard controls", async ({
  page,
}) => {
  await page.goto("./#touchscreen?p=6&at=0.4");
  const svg = page.locator(".stage svg");
  const finger = page.getByRole("slider", { name: "Finger position" });
  await expect(finger).toHaveAttribute("aria-valuetext", "Row 2, column 2");
  await expect(svg).toHaveAccessibleDescription(
    /Scanning row 2. Drop detected at Row 2, column 2/,
  );
  const last = page.getByRole("radio", { name: "Row 3, column 4" });
  await last.click();
  await expect(finger).toHaveValue("12");
  await expect(svg).toHaveAccessibleDescription(/No drop detected yet/);
  await last.press("ArrowLeft");
  await expect(finger).toHaveValue("11");
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(
    /Scan complete. Drop detected at Row 3, column 3/,
  );
  await finger.press("Home");
  await expect(
    page.getByRole("radio", { name: "Row 1, column 1" }),
  ).toBeChecked();
});

test("movable lever targets follow the beam and equal torques keep it level", async ({
  page,
}) => {
  await page.goto("./#lever?p=4&at=0.94");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(/Right down/);
  await page.getByRole("radio", { name: "Position at 1 m" }).click();
  await expect(svg).toHaveAccessibleDescription(/Left down/);
  await page.getByRole("radio", { name: "Position at 2 m" }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Left torque 200 newton-meters. Right torque 200 newton-meters. Balanced/,
  );
  await page.locator(".steps button").first().click();
  await page.locator(".parameter input").press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Right torque 400 newton-meters. Beam held level/,
  );
});

test("tempering melts less stable crystals while excessive reheating also melts Form V seeds", async ({
  page,
}) => {
  await page.goto("./#chocolate?p=31&at=0.27");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /45.0 degrees Celsius. Lower-melting crystals absent. Form V seeds absent/,
  );
  await page.locator(".steps button").nth(1).click();
  await expect(svg).toHaveAccessibleDescription(
    /28.0 degrees Celsius. Lower-melting crystals present. Form V seeds present/,
  );
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(
    /31.0 degrees Celsius. Lower-melting crystals absent. Form V seeds present/,
  );
  await page.locator(".parameter input").press("End");
  await expect(svg).toHaveAccessibleDescription(
    /36.0 degrees Celsius. Lower-melting crystals absent. Form V seeds absent/,
  );
});

test("fact card export reports a failed PNG encode and supports retry", async ({
  page,
}) => {
  await page.goto("./#gears");
  await page.evaluate(() => {
    const encode = HTMLCanvasElement.prototype.toBlob;
    HTMLCanvasElement.prototype.toBlob = function (callback) {
      HTMLCanvasElement.prototype.toBlob = encode;
      callback(null);
    };
  });
  const button = page.getByRole("button", { name: "Fact card" });
  await button.click();
  await expect(page.locator(".actions [role=status]")).toContainText(
    "Export failed",
  );
  const pending = page.waitForEvent("download");
  await button.click();
  expect((await pending).suggestedFilename()).toBe("gears-fact.png");
});

test("each new loom pick reverses the shuttle and the visible weave", async ({
  page,
}) => {
  await page.goto("./#loom?p=1&at=0.48");
  const diagram = page.locator(".stage svg");
  await expect(diagram).toHaveAccessibleDescription(
    /Pick 1. Weft passes under odd and over even warp threads. Shuttle moving left to right/,
  );
  const pick = page.getByRole("slider", { name: "Pick number" });
  await pick.press("ArrowRight");
  await expect(diagram).toHaveAccessibleDescription(
    /Pick 2. Weft passes over odd and under even warp threads. Shuttle moving right to left/,
  );
  await page.locator(".steps button").last().click();
  await expect(diagram).toHaveAccessibleDescription(
    /New weft packed against the cloth/,
  );
});

test("compare lens cases, retain keyboard focus and share the selected state", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#lens?p=30&speed=2");
  const experiment = page.getByRole("group", {
    name: "How does the image change across the focal point?",
  });
  const lens = page.locator(".stage svg");
  const focal = experiment.getByRole("button", { name: "5 cm" });
  await focal.focus();
  await focal.press("Enter");
  await expect(focal).toBeFocused();
  await expect(focal).toHaveAttribute("aria-pressed", "true");
  await expect(lens).toHaveAccessibleDescription(/parallel. No finite image/);
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeVisible();
  await experiment.getByRole("button", { name: "4 cm" }).click();
  await expect(focal).toHaveAttribute("aria-pressed", "false");
  await expect(lens).toHaveAccessibleDescription(/Virtual upright image/);
  await page.getByRole("button", { name: "Share", exact: true }).click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toContain("#lens?p=4&at=0.9&speed=2");
  await page.goto(link);
  await expect(
    experiment.getByRole("button", { name: "4 cm" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(lens).toHaveAccessibleDescription(/Virtual upright image/);
});

test("coastal breeze reverses with temperature contrast and fades at equality", async ({
  page,
}) => {
  await page.goto("./#breeze?p=12&at=0.9");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Surface breeze from sea to land. Air rises over the land./,
  );
  await page
    .getByRole("button", { name: "Equal temperatures", exact: true })
    .click();
  await expect(svg).toHaveAccessibleDescription(
    /Sea 18 degrees Celsius. Land 18 degrees Celsius. No temperature-driven breeze/,
  );
  await expect(svg.getByText("No local breeze", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Land cooler", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Land 12 degrees Celsius. Surface breeze from land to sea. Air rises over the sea./,
  );
  await expect(svg.getByText("No local breeze", { exact: true })).toHaveCount(
    0,
  );
});

test("gyroscope deflection follows the drive velocity and reverses with rotation", async ({
  page,
}) => {
  await page.goto("./#gyroscope?p=90&at=0.91");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Drive velocity right. Sideways acceleration downward, 0.133/,
  );
  await page.getByRole("button", { name: "Clockwise", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Drive velocity right. Sideways acceleration upward, 0.133/,
  );
  await page.getByRole("button", { name: "Stopped", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Rotation rate 0 degrees per second. Drive velocity right. Sideways acceleration zero/,
  );
  await page
    .getByRole("button", { name: "Counterclockwise", exact: true })
    .click();
  await page.locator(".steps button").nth(1).click();
  await expect(svg).toHaveAccessibleDescription(
    /Drive velocity left. Sideways acceleration upward/,
  );
});

test("the saved library and its lesson expose a named main landmark and a heading hierarchy", async ({
  page,
}) => {
  await page.goto("./#gears");
  await page
    .getByRole("button", { name: "Bookmark Gears", exact: true })
    .click();
  await page.getByRole("link", { name: "Saved", exact: true }).click();
  const saved = page.getByRole("main", { name: "Saved topics", exact: true });
  await expect(saved).toBeFocused();
  await expect(
    saved.getByRole("heading", { level: 1, name: "Saved topics" }),
  ).toBeVisible();
  const card = saved.getByRole("heading", {
    level: 2,
    name: "Gears",
    exact: true,
  });
  await expect(card).toBeVisible();
  await card.click();
  await expect(
    page.getByRole("main", { name: "Gears", exact: true }),
  ).toBeFocused();
});

test("a farther satellite moves slower and needs longer to complete a lap", async ({
  page,
}) => {
  await page.goto("./#orbit?p=2&at=0.9");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Orbital speed 5.59 kilometers per second. Period 3.98 hours/,
  );
  await page.locator(".parameter input").press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Orbital speed 3.95 kilometers per second. Period 11.25 hours/,
  );
  await expect(svg).toContainText("3.95 km/s · 11.25 h per lap");
  await page.locator(".parameter input").press("Home");
  await expect(svg).toContainText("5.59 km/s · 3.98 h per lap");
});

test("packets queue behind a slower outgoing link and wait for complete reception", async ({
  page,
}) => {
  await page.goto("./#packets?p=4&at=0.43");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Waiting 3. Delivered 2 of 6. Last packet finishes at 13.00/,
  );
  await page.getByRole("button", { name: "8 Mb/s", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Waiting 0. Delivered 5 of 6. Last packet finishes at 7.00/,
  );
  await page.locator(".parameter input").press("End");
  await expect(svg).toHaveAccessibleDescription(
    /Waiting 0. Delivered 5 of 6. Last packet finishes at 6.67/,
  );
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(/Waiting 0. Delivered 6 of 6/);
});

test("comparison results follow keyboard choices and clear on playback", async ({
  page,
}) => {
  await page.goto("./#orbit?at=0.25");
  const result = page.getByRole("status", { name: "Experiment result" });
  await expect(result).toBeEmpty();
  const inner = page.getByRole("button", {
    name: "2 Earth radii",
    exact: true,
  });
  await inner.focus();
  await inner.press("Enter");
  await expect(inner).toBeFocused();
  await expect(result).toContainText("Period 3.98 hours");
  const elapsed = (await result.innerText()).split("Elapsed ")[1];
  expect(elapsed).toMatch(/3\.29 hours/);
  await page
    .getByRole("button", { name: "4 Earth radii", exact: true })
    .click();
  await expect(result).toContainText("Period 11.25 hours. Elapsed " + elapsed);
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(result).toBeEmpty();
});

test("GPS clock offsets change the measured range after signal arrival", async ({
  page,
}) => {
  await page.goto("./#gps?p=1&at=0.24");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(/Signal in flight/);
  await page.locator(".steps button").last().click();
  await expect(svg).toHaveAccessibleDescription(
    /True travel time 67.380 milliseconds. Measured time 67.381 milliseconds. Range error 300 meters/,
  );
  await page.getByRole("button", { name: "1 µs behind" }).click();
  await expect(svg).toHaveAccessibleDescription(
    /Measured time 67.379 milliseconds. Range error -300 meters/,
  );
  await page.getByRole("button", { name: "On time", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(/Range error 0 meters/);
});

test("kidney filter keeps cells in blood while filtered water has two possible paths", async ({
  page,
}) => {
  await page.goto("./#kidney?p=1&at=0.49");
  const svg = page.locator(".stage svg");
  await expect(svg).toHaveAccessibleDescription(
    /Red blood cell. Stays in blood/,
  );
  const tracer = page.getByRole("slider", { name: "Tracer" });
  await expect(tracer).toHaveAttribute("aria-valuetext", "Red blood cell");
  await tracer.press("ArrowRight");
  await expect(tracer).toHaveAttribute("aria-valuetext", "Water A");
  await expect(svg).toHaveAccessibleDescription(/Water A. In the tubule/);
  await page.getByRole("button", { name: "Water A", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(/Water A. Returns to blood/);
  await page.getByRole("button", { name: "Water B", exact: true }).click();
  await expect(svg).toHaveAccessibleDescription(/Water B. Leaves in urine/);
});
