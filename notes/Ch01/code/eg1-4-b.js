// Example 1-4-b. t2's callback would never be invoked

const t1 = setTimeout(() => console.log('t1'), 5_000);
const t2 = setTimeout(() => console.log('t2'), 3_000);
// ...
// t1.unref();
// ...
clearTimeout(t2);