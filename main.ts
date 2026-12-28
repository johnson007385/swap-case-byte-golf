import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
const output = data.map((value) =>
  (value | 32) >= 97 && (value | 32) <= 122 ? value ^ 32 : value
);
writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
