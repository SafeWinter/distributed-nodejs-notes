// Example 1-5 (a). event-loop-phases.js under ESM module system

import fs from "node:fs";

const __filename = import.meta.filename;

setImmediate(() => console.log(1));

Promise.resolve().then(() => console.log(2));
process.nextTick(() => console.log(3));

fs.readFile(__filename, () => {
  console.log(4);
  setTimeout(() => console.log(5));
  setImmediate(() => console.log(6));
  process.nextTick(() => console.log(7));
});

console.log(8);
