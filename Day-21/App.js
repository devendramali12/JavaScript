let a = 20;
let b = 20;

console.log(a == b); //? True

let ar = [10, 20];
let br = [10, 20];

console.log(ar == br); //? false

let x = 10;
let y = x;
console.log(y);
y = 20;
console.log(y);
console.log(x);

let std = {
  name: "abc",
  id: 100,
  skills: "SQL",
};

let copy = std;
std.name = "pqr";
console.log(copy);
console.log(std == copy);

const c = 100;
// c = 90; Uncaught TypeError: Assignment to constant variable.

const emp = {
  name: "abc",
  id: 900,
};
emp.name = "Sachin";
emp.id = 25;
// emp = {};  Error
console.log(emp);

console.log();
console.log();
console.log();

//? Shallow copy

let employee = {
  name: "dhoni",
  id: 20,
  skills: ["js", "java"],
  address: {
    location: "JSpider Thane",
  },
  salary: 10000,
};
console.log(employee);

let copy1 = employee;
// employee.name = "Virat";
// employee.address.location = "QSpider Thane";
// console.log(copy1);
// console.log(copy1 == employee);

//! Object.assign

let copy2 = Object.assign({}, employee);
// employee.name = "Virat";
// employee.id = 130;
// employee.address.location = "Qspider Thane";
// console.log(copy2 == employee);
// console.log(copy2);

//! Spread op.

let copy3 = { ...employee };
// employee.name = "Virat";
// employee.address.location = "QSpider Thane";
// console.log(copy3 == employee);
// console.log(copy3);

//! For in Loop
// let copy4 = {};
// for (let key in employee) {
//   copy4[key] = employee[key];
// }
// employee.name = "Virat";
// employee.address.location = "QSpiders Thane";
// console.log(copy4);

//! Deep Copy

let copy5 = structuredClone(employee);

// employee.name = "Virat";
// employee.address.location = "QSpider Thane";
// console.log(copy5);

let str = JSON.stringify(employee);
// console.log(str);

let copy6 = JSON.parse(str);
employee.name = "Virat";
employee.id = 69;
employee.skills = ["SQL", "ADVANCE JAVA"];
employee.address.location = "QStpider Thane";
console.log(copy6);
console.log(employee);
