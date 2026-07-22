#!/usr/bin/node

// Example 1-3. Node.js threads

const fs = require("fs");

fs.readFile("/etc/passwd", (err, data) => {
  if (err) throw err;
  console.log(data);
});

setImmediate(() => {
  console.log("This runs while file is being read");
});
