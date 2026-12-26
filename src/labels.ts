type Point = [number, number];
export function anchors(id: string, t: number, p: number): Point[] {
  const a = 2 * Math.PI * t;
  switch (id) {
    case "gears":
      return [
        [158, 150],
        [250, 122],
        [296, 108],
      ];
    case "rocket": {
      const y = 172 - Math.max(0, p / 100 - 1) * 145 * t * t;
      return [
        [210, y + 7],
        [210, y + 30],
        [210, y + 51],
      ];
    }
    case "lungs":
      return [
        [210, 192 + 49 * (1 - Math.cos(a)) * 0.005 * p],
        [211, 56],
        [277, 121],
      ];
    case "rain":
      return [
        [129, 243],
        [251, 93],
        [289, 174],
      ];
    case "orbit": {
      const angle = a * Math.pow(3 / p, 1.5);
      const x = 210 + 29 * p * Math.cos(angle),
        y = 140 + 29 * p * Math.sin(angle);
      return [
        [x - 32 * Math.sin(angle), y + 32 * Math.cos(angle)],
        [210, 140],
        [x, y],
      ];
    }
    default:
      throw Error("Missing diagram anchors: " + id);
  }
}
