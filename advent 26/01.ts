import fs from "node:fs";

const data = fs.readFileSync("./01.txt", "utf8");
const counts: Record<string, number> = {};
data.split("\n").forEach((line) => {
  counts[line] = counts[line] ? counts[line] + 1 : 1;
});

const total = Object.entries(counts)
  .toSorted(([_1, count1], [_2, count2]) => count1 - count2)
  .slice(0, 3)
  .reduce((accumulator, [currentValue]) => accumulator * parseInt(currentValue), 1);

console.log(total);
