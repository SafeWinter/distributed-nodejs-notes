// Example 1-8. Correction: unleasing Zalgo

function myAsyncOperation(count, callback) {
  Promise.resolve().then(() => {
    callback()
    return count
  }).catch(callback)
}

function foo(count, callback) {
  if (count <= 0) {
    return process.nextTick(() => callback(new TypeError("count > 0")));
  }
  myAsyncOperation(count, callback);
}

const assert = console.assert.bind(console);

const value = parseInt(process.argv[2], 10) || 3

let bar = false;
foo(value, () => {
  assert(bar);
});
bar = true;
