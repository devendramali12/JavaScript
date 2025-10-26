let s1 = "Java";
let s2 = "javascript";
let s3 = "react";

let r1 = s1.concat(s1, s2, s3);
console.log(r1);

let res = s2.split("");
console.log(res);

//? reverse the string
let s4 = "hello";
let a = s4.split("");
a.reverse();
// let rev = a.join("");
// console.log(rev);

let rev = s4.split("").reverse().join("");
console.log(rev);
