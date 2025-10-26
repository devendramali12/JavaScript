//! Square each element of the array

let arr = [1, 2, 3, 4, 5];

let newArr = arr.map((v) => v * v);
console.log(newArr);

//! Filter the even number and odd numbers fromm array

let a1 = [10, 15, 20, 25, 30, 35, 40];

let even = a1.filter((v) => v % 2 == 0);
console.log("Even Elements in Array :- " + even);
let odd = a1.filter((v) => v % 2 != 0);
console.log("Odd Elements in Array :- " + odd);

//!  Find the 1st number which is greater than 10

let a2 = [11, 20, 15, 40, 10, 36, 52, 45, 85, 22, 101, 5, 8];
let num = a2.find((v) => v > 10);
console.log("1st number which is greater than 10 is :- " + num);

//! Check if any number is negative or not in array

let a3 = [20, 15, -40, 10, 36, 52, -45, 85, 22, 11, 5, 8];
let res = a3.some((v) => v < 0);
console.log("Is there any negative number in array :- " + res);

//! check the positive number in array

let a4 = [20, 15, 40, 10, 36, 52, 45, 85, 22, 11, 5, 8];
let res1 = a4.every((v) => v > 0);
console.log("Are all the numbers positive in array :- " + res1);

//! Sort the array in ascending and descending order

let a5 = [10, 5, 77, 852, 33, 45, 65, 20, 89, 100, 1];
a5.sort((a, b) => a - b);
console.log("Array in Ascending Order :- " + a5);
a5.sort((a, b) => b - a);
console.log("Array in Descending Order :- " + a5);

//!  WAP to convert an array of temperature in Celsius to Fahrenheit using map and forEach

let cel = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let fah = cel.map((v) => (v * 9) / 5 + 32);
console.log("Temperature in Fahrenheit :- " + fah);
let fah1 = [];
cel.forEach((v) => {
  let f = (v * 9) / 5 + 32;
  fah1.push(f);
});
console.log("Temperature in Fahrenheit using forEach :- " + fah1);

//!  WAP to extract the 1st letter of each word in the string array

let name = ["nitin", "anil", "sunil", "rahul", "sachin"];
let res2 = name.map((v) => v[0].toUpperCase());
console.log("1st letter of each word in the string array :- " + res2);

//! Find the second maximum and second minimum number in the array

let a6 = [10, 5, 77, 852, 33, 45, 65, 20, 89, 100, 1];
a6.sort((a, b) => a - b);
console.log("2nd Minimum Number in the array :- " + a6[1]);
a6.sort((a, b) => b - a);
console.log("2nd Maximum Number in the array :- " + a6[1]);

let dev = [8, 100, 25, 65, 863, 2, 45, 63, 22, 11];
dev.sort((a, b) => a - b);
console.log(dev);
console.log("2nd minimum number in the array :- " + dev[1]);

//! Find the first sring which is longer than 5 characters

let str = ["java", "javascript", "python", "html", "css", "reactjs", "angular"];
let r1 = str.find((v) => v.length > 5);
console.log("First string which is longer than 5 characters :- " + r1);

//? Check the number in an array is divisible by 5

let n1 = [10, 15, 22, 33, 40, 55, 60, 77, 85];
let r3 = n1.every((v) => v % 5 == 0);
console.log("Are all the numbers divisible by 5 :- " + r3);
let r4 = n1.some((v) => v % 5 == 0);
console.log("Is there any number which is divisible by 5 :- " + r4);

///? Check if all the elements in the array are prime numbers

let n2 = [2, 3, 5, 7, 11, 13, 17, 19];
let isPrime = (num) => {
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return num > 1;
};
let r5 = n2.every(isPrime);
console.log("Are all the elements in the array prime numbers :- " + r5);

let n3 = [4, 6, 8, 9, 10, 12];
let r6 = n3.every(isPrime);
console.log("Are all the elements in the array prime numbers :- " + r6);

//? find the average from a number of array

let arr6 = [2, 14, 5, 6, 55, 63, 2, 17, 7, 85];
let avg = 0;

for (let i = 0; i < arr6.length; i++) {
  avg += arr6[i];
}
console.log(avg / arr6.length);

let num1 = 12345;
let revnum = 0;

while (num1 !== 0) {
  let last = num1 % 10; // get last digit
  revnum = revnum * 10 + last; // build reversed number
  num1 = Math.floor(num1 / 10); // remove last digit
}

console.log("Reverse Number :- " + revnum);
