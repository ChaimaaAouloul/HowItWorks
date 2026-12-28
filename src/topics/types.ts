import type { Lesson } from "../lessons";
import type { ReactNode } from "react";
export type Point = [number, number];
export type Topic = Lesson & {
  describeReading?: (time: number, parameter: number) => string;
  labelPositions?: Point[];
  draw: (time: number, parameter: number) => ReactNode;
  points: (time: number, parameter: number) => Point[];
};
export const range = (count: number) =>
  Array.from({ length: count }, (_, i) => i);
export const paper = "#fffbed",
  ink = "#1c1b21",
  red = "#ff684a",
  blue = "#477cec",
  yellow = "#ffce43";
