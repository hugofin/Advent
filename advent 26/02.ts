import fs from "node:fs";

const trip = fs.readFileSync("./02.txt", "utf8");

const getDistance = (current: number, next: number) => {
  switch (true) {
    case current === -1:
      return next;
    case next > current:
      return next - current;
    case next === current:
      return 6;
    case next < current:
      return next - current + 6;
    default:
      return 0;
  }
};

const lights = ["r", "o", "y", "g", "b", "v"];

const calculateTrip = (instruction: string) => {
  let current = lights[0];
  let [next, ...rest] = instruction;
  let totalDistance = 0;

  while (next) {
    totalDistance += getDistance(lights.indexOf(current), lights.indexOf(next));
    [current, next, ...rest] = [next, ...rest];
  }

  return totalDistance;
};

console.log(calculateTrip(trip));

const idealOrder = ["r", "v", "b", "g", "y", "o"];
const longestTrip = trip
  .split("")
  .toSorted((a, b) => idealOrder.indexOf(a) - idealOrder.indexOf(b))
  .join("");

console.log(calculateTrip(longestTrip));
