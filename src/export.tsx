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

async function draw(ctx: CanvasRenderingContext2D, svg: SVGElement) {
  const image = new Image();
  image.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await image.decode();
  ctx.drawImage(image, 0, 0, 1260, 840);
}

export async function downloadCard(item: Lesson, svg: SVGElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 1260;
  canvas.height = 1575;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = item.color;
  ctx.fillRect(0, 0, 1260, 1575);
  await draw(ctx, svg);
  ctx.fillStyle = "#1b1b22";
  ctx.fillRect(0, 840, 1260, 735);
  ctx.fillStyle = item.color;
  ctx.font = "bold 78px sans-serif";
  ctx.fillText(item.title, 74, 977, 1110);
  ctx.fillStyle = "white";
  ctx.font = "46px sans-serif";
  let line = "",
    y = 1080;
  for (const word of item.fact.split(" ")) {
    if (ctx.measureText(line + word).width > 1100) {
      ctx.fillText(line, 74, y);
      line = "";
      y += 60;
    }
    line += word + " ";
  }
  ctx.fillText(line, 74, y);
  ctx.font = "bold 34px sans-serif";
  ctx.fillStyle = item.color;
  ctx.fillText("HowItWorks   /   " + item.category, 74, 1495);
  canvas.toBlob((blob) => {
    if (blob) save(blob, item.id + "-fact.png");
  });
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
  try {
    for (let frame = 0; frame < 72; frame++) {
      flushSync(() => root.render(<Art lesson={item} p={p} t={frame / 72} />));
      ctx.fillStyle = item.color;
      ctx.fillRect(0, 0, 1260, 840);
      await draw(ctx, mount.querySelector("svg")!);
      const { data } = ctx.getImageData(0, 0, 504, 336);
      const palette = quantize(data, 96);
      gif.writeFrame(applyPalette(data, palette), 504, 336, {
        palette,
        delay: 12000 / 72 / speed,
      });
    }
    gif.finish();
    save(new Blob([gif.bytes()], { type: "image/gif" }), item.id + ".gif");
  } finally {
    root.unmount();
  }
}
