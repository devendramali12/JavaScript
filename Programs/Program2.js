//! Reverse the array using for loop and while loop and do while loop

let arr = [10, 20, 30, 40, 50, 60];
let rev = [];
for (let i = arr.length - 1; i >= 0; i--) {
  rev.push(arr[i]);
}
console.log("Reversed array using for loop :- " + rev);

let j = arr.length - 1;
let rev1 = [];
while (j >= 0) {
  rev1.push(arr[j]);
  j--;
}
console.log("Reversed array using while loop :- " + rev1);

let k = arr.length - 1;
let rev2 = [];
do {
  rev2.push(arr[k]);
  k--;
} while (k >= 0);
console.log("Reversed array using do while loop :- " + rev2);

//? Reverse the string using for loop and while loop and do while loop

let name = "Devendra";
let revvv = "";

for (let i = 0; i < name.length; i++) {
  revvv = name[i] + revvv;
}
console.log("Reversed string using for loop :- " + revvv);

let name1 = "Devendra"; 
let revvv1 = "";
let l = 0;
do {
  revvv1 = name1[l] + revvv1;
  l++;
} while (l < name1.length);
console.log("Reversed string using do while loop :- " + revvv1);

let name2 = "Devendra";
let revvv2 = "";
let m = 0;
while (m < name2.length) {
  revvv2 = name2[m] + revvv2;
  m++;
}
console.log("Reversed string using while loop :- " + revvv2);

///? Find the maximum and minimum number in the array [Don't Use sort() method]
let a = [10, 5, 77, 852, 33, 45, 65, 20, 89, 100, 1];
let max = a[0];
let min = a[0];
for (let i = 1; i < a.length; i++) {
  if (a[i] > max) {
    max = a[i];
  }
  if (a[i] < min) {
    min = a[i];
  }
}
console.log("Maximum number is: " + max);
console.log("Minimum number is: " + min);

//? Check if the number is prime or not
let num = 29;
let isPrime = true;
for (let i = 2; i <= Math.sqrt(num); i++) {
  if (num % i === 0) {
    isPrime = false;
    break;
  }
}
if (isPrime) {
  console.log(num + " is a prime number.");
} else {
  console.log(num + " is not a prime number.");
}

//? Fibonacci series up to n terms

let first = 0;
let second = 1;
let numb = 10;

for (let i = 1; i <= numb; i++) {
  console.log(first);
  let next = first + second;
  first = second;
  second = next;
}

//! Remove the duplicate from the array

let arr2 = [10, 20, 30, 20, 40, 10, 50, 30];

let uniqueArr2 = arr2.filter((item, index) => arr2.indexOf(item) === index);

console.log("Unique Array :- " + uniqueArr2);
