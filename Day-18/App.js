//? Literal Way
let emp = {
  name: "xyz",
  id: 900,
  age: 23,
  salary: 9000,
  isMarried: false,
  kids: null,
  skills: ["js", "SQL"],
};

//! Class and Constructor

class Employee {
  // Zero parameterized constructor
}
let e1 = new Employee();
e1.name = "abc";
e1["id"] = 123;
console.log(e1);

class Student {
  constructor(name, id, skills) {
    this.sName = name;
    this.sId = id;
    this.sSkills = skills;
  }
}

let s1 = new Student("xyz", 20, ["js", "Java"]);
console.log(s1);

let s2 = new Student("pqr", 20, ["SQL"]);
console.log(s2);

class Users {
  bonus = 200;
  static a = 900;
  constructor(name) {
    this.uName = name;
  }
  demo() {
    console.log("demo");
    console.log(this.uName);
  }
  static staticMethod() {
    console.log("Static");
  }
}

Users.a = 1000;
console.log(Users.a);

let u1 = new Users("Sachin");
u1.bonus = 300;
console.log(u1);

let u2 = new Users("Dhoni");
console.log(u2);
u2.demo();
u1.demo();
