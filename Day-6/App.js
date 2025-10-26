var a = 100; //! global scope

function f1() {} //! Global Scope
let c = 900; //! Script Scope
//let a = "str";

function f2() {
  let x = 90;
  const y = 80;
  var a = "js";
  console.log(x, y, a);
  function inner() {
    let v = "python";
    console.log("nested fn");
  } //? Local Scope
}
f2();

{
  let c = "javascript"; //! Block Scope
  console.log(c);
  const q = 90;
  var m = "java"; //? Global Scope
  console.log(q);
}

// Closure

function d1() {
  let k = 1;
  console.log(k);
  function d2() {
    let j = 2;
    console.log(k); //? Closure
    console.log(j);
  }
  d2();
}

d1();

//! lexical scoping / Scope Chaining  :

var n1 = 100;
function g1() {
  // var n1 =200;
  function g2() {
    // var n1 = 300;
    console.log(n1);
  }
  g2();
}
g1();
