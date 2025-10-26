let emp = {
  name: "xyz",
  id: 900,
  age: 23,
  salary: 9000,
  isMarried: false,
  kids: null,
  skills: ["js", "SQL"],
};

Object.freeze(emp);
// Object.seal(emp);

emp.bonus = 300;
emp.isMarried = true;
delete emp["id"];
// console.log(Object.isFrozen(emp));
// console.log(emp);
// console.log(Object.isSealed(emp));

for (let b in emp) {
  //   console.log(b);
  //   console.log(emp.b); //? Undefined
  //   console.log(emp[b]);
}

let d1 = "name";
let name = "id";
// console.log(emp.name);
// console.log(emp.d1);

// console.log(emp[d1]);

//! Object Keys():

let key = Object.keys(emp);
// console.log(key);

//! Object.value():

let val = Object.values(emp);
// console.log(val);

for (let v of val) {
  //   console.log(v);
}

//? Object Enteries ():

let entry = Object.entries(emp);
// console.log(entry);

//? Object.assign ():

let a = { name: "abc" };
let c = { id: 12, age: 20 };
let d = { skills: "SQL", age: 25 };

let r1 = Object.assign(a, c, d);
console.log(r1);

console.log(a);
console.log(c, d);
console.log(r1 == a);

//? how to copy the object

let std = {
  name: "abc",
  id: 90,
  skills: ["python", "php"],
};

//? By Copying The Refernce

let copy1 = std;
console.log(copy1);

//? Using Object.assign()

let copy2 = Object.assign({}, std);
console.log(copy2);

//? For in loop

copy3 = {};
for (let i in std) {
  copy3[i] = std[i];
}
console.log(copy3);
