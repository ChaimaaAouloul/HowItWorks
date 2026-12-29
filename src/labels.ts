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
    default:
      throw Error("Missing diagram anchors: " + id);
  }
}
