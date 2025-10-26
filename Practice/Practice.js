// function f1() {
//   let a = 10;
//   function f2() {
//     console.log(a);
//   }
//   f2();
// }
// f1();

// let b = function () {
//   console.log("Function With Expression");
// };
// b();

// let c = () => {
//   console.log("I Am Arrow Function");
// };
// c();

// function f1(x, y) {
//   x();
//   y();

// }
// let x = () => {
//   console.log("Hello");
// };
// let y = () => {
//   console.log("World");
// };
// f1(x,y);

// (
//     function (){
//         console.log("Heyyy")
//     }
// )();

//? Curring fn

// function f1(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }
// let r1 = f1(10)(20)(30);
// console.log(r1);

let arr = [20, 10, 2, 3, 555, 69, 85, 75, 20];
console.log(arr.length);
console.log(Array.isArray(arr));

let a = new Array(10, 20, 3, 0, 5, 10, 22, 52, 36);
console.log(a);

let b = Array.of(50, 5, 4, 63, 2, 11, 86);
// console.log(b);
b.push(5);
console.log(b);
b.unshift(11);
console.log(b);
b.pop();
console.log(b);
b.shift();
console.log(b);

console.log(b.slice(2, 5));

// console.log(b.splice(0, 4, 1, 2, 3, 4, 5, 6));
let ar = [10, 20, 30, 40, 50, 60, 70, 80, 90];
ar.reverse();
console.log(ar);

let x = [1, 2, 3, 4];
let y = [5, 6, 7, 9];
let z = [10, 11, 12, 13, 14, 15];
let z1 = x.concat(y, z);
console.log(z1);
