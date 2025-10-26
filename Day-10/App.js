var arr = [20, 10, 5, 4, 55, 66, 63, 33, 22, 11]; //? homogeneous array

console.log(arr.length);
console.log(arr[3]);
console.log(arr[arr.length - 1]);

arr[3] = 100;
console.log(arr);
arr[18] = 500;
console.log(arr[8]);
console.log(arr[15]);

delete arr[5];
console.log(arr[5]);

console.log(typeof arr);

var a = [100, "js", true, 10.33, () => {}, { name: "abc" }]; //? hetrogeneous array

let n = { name: "abc" };
let res = Array.isArray(a);
console.log(res);

//? how to create an array

let x1 = new Array(6);
console.log(x1);

let x2 = Array.of(20);
console.log(x2);
