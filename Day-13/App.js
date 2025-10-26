let arr = [20, 30, 40, 10, 50, 60];

let r1 = arr.map((a, b, c) => {
  return a > 10 ? "java" : "js";
});
console.log(r1);

let r2 = arr.map(function (v) {
  return v * 2;
});
console.log(r2);

let newArr = [];

arr.forEach((v) => {
  let c = v * 2;
  newArr.push(c);
});
console.log(newArr);

//? reduce()

let r3 = arr.reduce((pv, cv) => {
  console.log(pv, cv);
  return pv + cv;
});

console.log(r3);

arr.reduceRight((pv, cv) => {
  console.log(pv, cv);
  return pv + cv;
}, 10);

//! sort();

let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.sort();
console.log(fruits);

let a1 = [20, 9, 400, 32, 1000, 1, 50, 10, 69];
a1.sort((a, b) => a - b);
console.log(a1);
