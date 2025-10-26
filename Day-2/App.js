// Arithemetic op.

console.log(20 + 30);
console.log(80 - 90);
console.log(-2 * -5);
console.log(50 / 5);
console.log(54 % 5);
console.log(10 ** 2);

let a = 10;
console.log(a++);
console.log(--a);

let c = 8;
let d = --c;
console.log(d, c);

//! Logical op.

console.log(true || false);
console.log(true || (false && true));
console.log((false && true) || false);

let x = false;
console.log(!x);

//& Comparison op.

console.log(20 > 50);
console.log(40 < 50);
console.log(10 > 10);
console.log(20 <= 30);

console.log(20 === 20);
console.log(30 == "30");
console.log(30 === "30");

console.log("str" == "str");
console.log("Str" == "Fruits");

console.log(10 != 10);
console.log(20 != 20);

console.log(100 != "100");
console.log(100 !== "100");

//? typeof operator
let y = true;
console.log(typeof y);

let n = 30;
console.log(typeof n);
console.log(typeof typeof n);

let ob = {};
console.log(typeof ob);

//todo concatenation operator

let s = "java";
let p = "python";
let q = "javascript";

let res = s + p + q;
console.log(res);

//! Assignment operator

let op = 30;
op = op + 5;
op += 5;
op -= 5;
op *= 2;
op /= 10;

console.log(op);

//! ternary operator

let n1 = 60;
let n2 = 70;

let big = n1 > n2 ? n1 : n2;
console.log(big);

let n3 = 33;
n3 % 2 == 0 ? console.log("even") : console.log("odd");
