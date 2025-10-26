// let arr = new Array(10, 20, 30, 40, 50);
// console.log(arr);

// console.log(arr.indexOf(10, 2));
// console.log(arr.lastIndexOf(10, 4));

// arr.fill("str", 1, 4);
// console.log(arr);

// let a = [10, 20, [30, 40, [50, 60, [10, 20, 30]]], 70, 80];
// console.log(a.flat(2));

//?  Array HOF !!!!!!!!!!

let ar = [10, 20, 30, 40, 50, 60];

let demo = function (v, i, ar) {
  return v >= 40;
};

let res = ar.find(demo);
// console.log(res);

// let index = ar.findIndex(demo);
// console.log(index);

// let a1 = ar.filter(demo);
// console.log(a1);

// let res1 = ar.some(demo);
// console.log(res1);

let res2 = ar.every(demo);
console.log(res2);
