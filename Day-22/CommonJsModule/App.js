let x = require("./Module");

console.log(x);

let { std, sub, sum, arr, multiply } = x;
console.log(std.name);
console.log(sub(200, 300));
console.log(sum(20, 60));
console.log(multiply(10,2));
console.log(arr);
