// "use strict";

// a = 20;
// console.log(a);

//! App.js:3 Uncaught ReferenceError: a is not defined

function d1(a, b, c) {
  //~ function d1(a, b, b) // Duplicate parameter name not allowed in this context
  console.log(a, b);
}
d1(10, 20, 30);

function g1() {
  console.log("hello");
  console.log(arguments);
  console.log(arguments[2]);
}
g1(10, 20, 30, 40, 50, 60);

// var let = "Hello World";  // Unexpected strict mode reserved word
// console.log(let);

// let arguments = 100;  Unexpected eval or arguments in strict mode
// console.log(arguments)

//! Window Object

console.log(window);
console.log(this);
console.log(window == this);
// window.alert("alert Method");
// window.document.writeln("Hello World");

var b = 200;
let a = 100;

// console.log(window.b);
// console.log(window.a);  var is global-object-bound, while let is block-scoped and not attached to window. undefined

function g2() {
  var b = 400;
  console.log(b);
  console.log(window.b);
  console.log(this.b);
}
g2();
