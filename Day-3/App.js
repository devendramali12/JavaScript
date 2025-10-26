//~ String
let s1 = 'java"script"';
console.log(s1.length);

let s2 = "java";
console.log(typeof s2);

let s3 = "Python   ";
console.log(s3[2]);
console.log(s3[54]);

console.log("Sum of 10 and 10 is 10+10");
console.log(`sum of 10 + 10 is ${10 + 10}`);

//~ Number

let c = 10.36548;
console.log(typeof c);

let v = 1000000000000000;
console.log(typeof v);

// boolean

var boo = true;
console.log(typeof boo);

//? bigint

let n1 = 45632144785698232455566665n;
console.log(typeof n1);

let n2 = 10n;
console.log(typeof n2);

//~Null

let p = {};
p = null;
console.log(typeof p); // Object
console.log(p);

//todo undefined

var demo;
console.log(demo);
console.log(typeof demo);

//~ NaN

console.log(10 + 10);
console.log(20 * 2);
console.log(30 - "java");

let c1 = 40 - "j";
console.log(c1);
console.log(typeof c1);

//! symbol

console.log(10 == 10);
console.log("str" == "str");
console.log("false" == false);
console.log(null == undefined);
console.log(NaN == NaN);
console.log(NaN === NaN);

let e1 = Symbol(10);
let e2 = Symbol(10);
console.log(e1 == e2);
