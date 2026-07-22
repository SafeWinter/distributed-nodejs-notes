// Example 1-2. JavaScript timing question

console.time("t1");
console.time("t2");
console.time("t3");
console.time("t4");
console.time("t5");

setTimeout(() => console.log("A") || console.timeEnd("t3"), 0);
console.log("B") || console.timeEnd("t1");
setTimeout(() => console.log("C") || console.timeEnd("t5"), 100);
setTimeout(() => console.log("D") || console.timeEnd("t4"), 0);

let i = 0;
while (i < 1_000_000_000) { // Assume this takes ~500ms
  let ignore = Math.sqrt(i);
  i++;
}

console.log("E") || console.timeEnd("t2");
