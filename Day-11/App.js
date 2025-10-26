var arr = [20, 30, 10, 50, 70];
let r1 = arr.push(100, 200, 300);
// console.log(r1);
// console.log(arr);

let r2 = arr.unshift(100, 200, 300, 400);
// console.log(r2);
// console.log(arr);

// let r3 = arr.pop();
console.log(arr);
// console.log(r3);
arr.pop();

// let r4 = arr.shift();
// console.log(r4);
// console.log(arr);

//? slice:
let ar = [20, 30, 10, 50, 80, 90, 70, 60, 100, 40];
// console.log(ar.slice(2, 6));
// console.log(ar.slice(7));
// console.log(ar.slice(-4));
// console.log(ar);

let r3 = ar.splice(4, 4);
console.log(r3);
console.log(ar);

//? reverse():

var d1 = Array.of(70, 80, 90, 60, 50);
d1.reverse();
console.log(d1);

//? concat():

let x = [90, 80];
let y = [70, 60];
let z = [50, 40];

let r4 = y.concat(y, z, z, x);
console.log(r4);
console.log(x);

//? includes():
console.log(d1.includes(70, 2));
