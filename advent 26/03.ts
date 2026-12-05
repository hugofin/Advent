import fs from "node:fs";

let total = 0;

const data = fs
  .readFileSync("./03.txt", "utf8")
  .split("\n")
  .map((x) => x.split(""));

const forest = data.flatMap((row, y) => row.flatMap((spot, x) => (spot === "#" ? [{ x, y }] : [])));

let tree = forest.shift();

while (tree) {
  const { x: treeX, y: treeY } = tree;

  forest.forEach(({ x: candidateX, y: candidateY }) => {
    const xOffset = candidateX - treeX;
    const yOffset = candidateY - treeY;

    if (
      forest.some(({ x, y }) => x === treeX - yOffset && y === treeY + xOffset) &&
      forest.some(({ x, y }) => x === candidateX - yOffset && y === candidateY + xOffset)
    ) {
      total += 1;
    }
  });

  tree = forest.shift();
}

console.log(total);
