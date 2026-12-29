import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Art } from "./Art";
import type { Lesson } from "./lessons";

function save(file: Blob, name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

async function diagramImage(svg: SVGElement) {
  const image = new Image();
  image.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await image.decode();
  return image;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  spacing: number,
) {
  let line = "";
  for (const word of text.split(" ")) {
    if (ctx.measureText(line + word).width > maxWidth) {
      ctx.fillText(line, x, y);
      line = "";
      y += spacing;
    }
    line += word + " ";
  }
  ctx.fillText(line, x, y);
}

export async function downloadCard(item: Lesson, svg: SVGElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 1260;
  canvas.height = 1575;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = item.color;
  ctx.fillRect(0, 0, 1260, 1575);
  ctx.drawImage(await diagramImage(svg), 0, 0, 1260, 840);
  ctx.fillStyle = "#1b1b22";
  ctx.fillRect(0, 840, 1260, 735);
  ctx.fillStyle = item.color;
  ctx.font = "bold 78px sans-serif";
  ctx.fillText(item.title, 74, 977, 1110);
  ctx.fillStyle = "white";
  ctx.font = "46px sans-serif";
  wrapText(ctx, item.fact, 74, 1080, 1100, 60);
  ctx.font = "bold 34px sans-serif";
  ctx.fillStyle = item.color;
  ctx.fillText("HowItWorks   /   " + item.category, 74, 1495);
  const image = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve),
  );
  if (!image) throw new Error("Could not encode fact card");
  save(image, item.id + "-fact.png");
}

export async function downloadAnimation(
  item: Lesson,
  p: number,
  speed: number,
) {
  const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
  const mount = document.createElement("div");
  const root = createRoot(mount);
  const canvas = document.createElement("canvas");
  canvas.width = 504;
  canvas.height = 336;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.scale(0.4, 0.4);
  const gif = GIFEncoder();
  const frameCount = 72;
  // GIF stores centiseconds. Round cumulative timestamps to avoid timing drift.
  const frameTime = (frame: number) =>
    10 * Math.round((1200 * frame) / (frameCount * speed));
  try {
    for (let frame = 0; frame < frameCount; frame++) {
      flushSync(() =>
        root.render(<Art lesson={item} p={p} t={frame / frameCount} />),
      );
      ctx.fillStyle = item.color;
      ctx.fillRect(0, 0, 1260, 840);
      ctx.drawImage(
        await diagramImage(mount.querySelector("svg")!),
        0,
        0,
        1260,
        840,
      );
      const { data } = ctx.getImageData(0, 0, 504, 336);
      const palette = quantize(data, 96);
      gif.writeFrame(applyPalette(data, palette), 504, 336, {
        palette,
        delay: frameTime(frame + 1) - frameTime(frame),
      });
    }
    gif.finish();
    save(new Blob([gif.bytes()], { type: "image/gif" }), item.id + ".gif");
  } finally {
    root.unmount();
  }
}

async function portraitFrame(
  ctx: CanvasRenderingContext2D,
  item: Lesson,
  value: number,
  t: number,
  svg: SVGElement,
) {
  const index = Math.floor(t * item.steps.length);
  const [heading, explanation] = item.steps[index];
  const image = await diagramImage(svg);
  ctx.save();
  ctx.fillStyle = item.color;
  ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = "#1b1b22";
  ctx.font = "bold 26px sans-serif";
  ctx.fillText("HowItWorks   /   " + item.category, 42, 86);
  ctx.font = "bold 58px sans-serif";
  ctx.fillText(item.title, 40, 158, 600);
  ctx.translate(0, 175);
  ctx.scale(720 / 1260, 720 / 1260);
  ctx.drawImage(image, 0, 0, 1260, 840);
  ctx.restore();

  ctx.fillStyle = "#1b1b22";
  ctx.fillRect(0, 670, 720, 610);
  ctx.fillStyle = item.color;
  ctx.fillRect(0, 670, 720 * t, 8);
  ctx.font = "bold 24px sans-serif";
  const [label, , , , unit] = item.parameter;
  ctx.fillText(label + " · " + value + " " + unit, 42, 736, 580);
  ctx.fillStyle = "white";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText(heading, 42, 813, 580);
  ctx.font = "31px sans-serif";
  wrapText(ctx, explanation, 42, 870, 580, 41);
}

export function recordingFormat() {
  if (
    typeof MediaRecorder === "undefined" ||
    typeof MediaRecorder.isTypeSupported !== "function" ||
    typeof HTMLCanvasElement.prototype.captureStream !== "function"
  )
    return undefined;
  return [
    "video/mp4;codecs=avc1.42E01F",
    "video/mp4",
    "video/webm;codecs=vp8",
    "video/webm",
  ].find((type) => MediaRecorder.isTypeSupported(type));
}

export class RecordingInterrupted extends Error {}

export async function downloadVideo(
  item: Lesson,
  value: number,
  speed: number,
  signal: AbortSignal,
  reportProgress: (percent: number) => void,
) {
  const mimeType = recordingFormat();
  if (!mimeType) throw new Error("No video encoder available");
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext("2d")!;
  const mount = document.createElement("div");
  const root = createRoot(mount);
  const stream = canvas.captureStream(24);
  const parts: Blob[] = [];
  const duration = 12000 / speed;
  try {
    const recorder = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: 3600000,
    });
    const stopped = new Promise<void>((resolve) => {
      recorder.onstop = () => resolve();
    });
    let failed = false;
    recorder.onerror = () => {
      failed = true;
    };
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) parts.push(event.data);
    };
    const render = async (t: number) => {
      flushSync(() =>
        root.render(
          <Art
            lesson={item}
            p={value}
            t={t}
            active={Math.floor(t * item.steps.length)}
          />,
        ),
      );
      await portraitFrame(ctx, item, value, t, mount.querySelector("svg")!);
    };
    await render(0);
    signal.throwIfAborted();
    recorder.start();
    try {
      const start = performance.now();
      let previous = start;
      let wallTime = Date.now();
      while (!signal.aborted && !failed) {
        await new Promise((resolve) => setTimeout(resolve, 1000 / 24));
        const now = performance.now();
        const currentWallTime = Date.now();
        // Some browsers pause the monotonic clock while the device sleeps.
        // A long gap would skip a portion of the real-time recording.
        if (now - previous > 1000 || currentWallTime - wallTime > 1000)
          throw new RecordingInterrupted();
        previous = now;
        wallTime = currentWallTime;
        const t = Math.max(0, (now - start) / duration);
        if (t >= 1 || signal.aborted) break;
        await render(t);
        reportProgress(Math.floor(t * 100));
      }
    } finally {
      if (recorder.state !== "inactive") recorder.stop();
      await stopped;
    }
    signal.throwIfAborted();
    if (failed || !parts.length) throw new Error("Could not record video");
    const extension = mimeType.startsWith("video/mp4") ? "mp4" : "webm";
    save(new Blob(parts, { type: mimeType }), item.id + "." + extension);
  } finally {
    stream.getTracks().forEach((track) => track.stop());
    root.unmount();
  }
}
