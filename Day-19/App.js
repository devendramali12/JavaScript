class Student {
  constructor(name, id) {
    this.name = name;
    this.id = id;
  }

  demo() {
    console.log("demo");
    console.log(this.id);
  }
}

let s1 = new Student("abc", 123);
console.log(s1);
s1.demo();

let s2 = new Student("xyz", 20);
s2.demo();

//? Constructor function
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

let e1 = new Employee("pqr", 2000);
console.log(e1);

let e2 = new Employee("abcd", 2000);
console.log(e2);

//! Object constructor

let a = new Object();
a.salary = 9000;
a.name = "bala";
a["Skills"] = ["js", "sql"];
console.log(a);

//? rest parameter

let arr = (a, b, ...c) => {
  console.log(a, b);
  console.log(c);
};
arr(10, 20, 30, 40, 50, 60);

//? spread operator
let s = "javascript";
console.log(...s);

let a1 = [10, 20, 30, 40, 50, 60];
console.log(...a1);

let std = { name: "Devendra", id: 123 };
// console.log(...std);

//! use cases

let str1 = "java";
let arr1 = [...str1];
console.log(arr1);

let x = [10, 20];
let y = [30, 40];
let z = [50, 60];
console.log(...x, ...y, ...z);

let arr3 = [90, 80, 70, 60];
function f2(a, ...b) {
  console.log(a, b);
}
f2(...arr3);

//? copy the array and object
let copy1 = [...arr3];
console.log(copy1);

//? how to convert array into object :

console.log({ ...arr3 });

let copy2 = { ...std };
console.log(copy2);
