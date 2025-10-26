var a = 90;
console.log(a); // 90
var a = 120;
console.log(a); // 120

var s;
console.log(s); // Undefined
x = "Java";
console.log(x);

let b = "python";
// let b = "php";  // Cannot redeclare block-scoped variable 'b'
b = "PHP";
console.log(b);

let y;
console.log(y);

const c = 10;
//  const c = 100;  // Cannot redeclare block-scoped variable 'c'

// c = 100;
// Uncaught TypeError: Assignment to constant variable.

// const c ;   // 'const' declarations must be initialized.

let q = (10, 20, 30, 40);
console.log(q); // op = 40 1st --> 10 then -->20 then --> 30 --> 40

var i, j, k;
i = 10;
j = 20;
k = 30;
console.log(i, j, k);

let a1234 = 40;
console.log(a1234);

var $ = 100;
console.log($);

var _ = 450;
console.log(_);

var firstName = "abc";
console.log(firstName);
