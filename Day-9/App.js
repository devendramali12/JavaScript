//! HOF :

function demo(x, y) {
  console.log(x, y);
  x();
  y();
  return 200;
}
demo(
  function () {
    console.log("annoymous function");
  },
  () => {
    console.log("Arrow function");
  }
);
//? IIFE
(function (a, b) {
  console.log("IIFE");
  console.log(a, b);
})(10, 20);

//? nested

let y = 90;
function d1() {
  console.log(y);
  function d2() {
    console.log(y);
    console.log("nested function");
  }
  d2();
}
d1();

//? currying
function f1(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

let r1 = f1(10)(20)(30);
console.log(r1);

//? pure function:

var sum = (x, y) => {
  let c = x + y;
  return c;
};

console.log(sum(30, 20));
console.log(sum(30, 20));
console.log(sum(30, 20));
console.log(sum(30, 20));
console.log(sum(30, 20));
console.log(sum(30, 20));
console.log(sum(30, 20));

//? impure function
var i = 10;
function impure(c, d) {
  i++;
  return c + d + i;
}
console.log(impure(10, 20));
console.log(impure(10, 20));
console.log(impure(10, 20));
console.log(impure(10, 20));
console.log(impure(10, 20));
