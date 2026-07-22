// Example 1-4-a. t1's callback continues to execute

const t1 = setTimeout(() => console.log('t1'), 3_000);
const t2 = setTimeout(() => console.log('t2'), 5_000);
// ...
t1.unref();
// ...
// clearTimeout(t2);