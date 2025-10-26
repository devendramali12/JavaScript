// let n = 15;
// if (n % 2 == 0) {
//   console.log("even");
// } else {
//   console.log("odd");
// }

// if (n > 10) {
//   console.log("hello");
// } else if (n > 15) {
//   console.log("hi");
// } else if (n > 30) {
//   console.log("bye");
// } else {
//   console.log("js");
// }

// let n1 = 34;

// switch (n1) {
//   case 31: {
//     console.log("31 days");
//     break;
//   }
//   case 32: {
//     console.log("32");
//     break;
//   }
//   case 30: {
//     console.log("30");
//     break;
//   }
//   case 40: {
//     console.log("40");
//   }
//   default: {
//     console.log("invalid");
//   }
// }
//! Looping Statements

let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}

let j = 5;
do {
  console.log("hi");
  j++;
} while (j < 5);

for (let k = 0; k <= 20; k++) {
  console.log("Hello");
}

// let s1 = "javascript";
// console.log(s1[4]);

let s1 = [10, 20, 30, 40, 50, 60];
for (let i = 0; i < s1.length; i++) {
  console.log(s1[i]);
}
//? reverse the array
let l = 0;
let newArr = [];
while (l < s1.length) {
  newArr.unshift(s1[l]);
  l++;
}
console.log(newArr);

let x = s1.length - 1;
let revArr = [];
do {
  revArr.push(s1[x]);
  x--;
} while (x >= 0);
console.log(revArr);

//? for in loop :

let a1 = [100, 200, 300, 400, 500];
for (let i in a1) {
  console.log(i); // index
}
for (let i of a1) {
  console.log(i); // value
}
