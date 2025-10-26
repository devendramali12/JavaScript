let s1 = "javascript";
console.log(s1.slice(4, 7));
console.log(s1.slice(-4, -1));

console.log(s1.substring(0, 4));

console.log(s1.includes("ava", 1));
console.log(s1.includes("vas", 4));
console.log(s1.lastIndexOf("a", 2));

console.log(s1[s1.length - 1]);
console.log(s1.charAt(2));
console.log(s1.toUpperCase());

let s2 = "HELLO";
console.log(s2.toLowerCase());

let s3 = "This is javascript lecture and javascript is fun";
let r2 = s3.replace("javascript", "Java");
console.log(r2);

let r3 = s3.replaceAll("javascript", "Java");
console.log(r3);

let s4 = "                    Welcome All !!!                   ";
console.log(s4.trim());
console.log(s4.trimStart());
console.log(s4.trimEnd());
