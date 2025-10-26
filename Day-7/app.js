//!
console.log("Start");

console.log(a); // Undefined
//console.log(b); //? Uncaught error
//console.log(c);

var a = 10;
let b = 20;
const c = 30;

//? function hoisting

d1();

function d1() {
  let x = 90;
  console.log(x);
  console.log("demo function");
}

//arr(); arr is not a function

var arr = () => {
  console.log("Arrow function");
};
arr();

//?? types of function :

//! anonymous

// function(){}

//! Named Function:
function f2() {
  console.log("named fn");
}
f2();

//! Function with expression :

let fn = function () {
  console.log("demo fn");
};
fn();

//! arrrow function :

var g1 = () => console.log("hi");
g1();

var g2 = (v) => v;
console.log(g2("Js"));
