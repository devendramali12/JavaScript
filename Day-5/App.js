function f1(a, b, c) {
  console.log(a, b);
  console.log(c);
  console.log("Start");
  var x = 100;
  console.log(x);
  console.log("end");
}

// f1(10n, null);
// f1();
// f1();

//! How to set the default value of parameter
function f2(x = 100, y = 200, z = 300) {
  console.log(x);
  console.log(y);
  console.log(z);
}
// f2();
// f2("java", "javascript", "python");

function f3() {
  let c = 200 + 300;
  console.log(c);
  return c;
}
let r1 = f3();
console.log(r1);

//? Output Method in JS
// 1. console.log()
// 2. alert()
// 3. document.write()
// 4. document.writeln()
// 5. prompt()

console.log("Hello World");

document.write("<h1>Welcome to JS</h1>");
document.write("Java");
document.writeln("Python");

// alert("Hello");

// let res = confirm("Are you above 18??");
// console.log(res);

let age = prompt("Enter your age");
console.log(age);
