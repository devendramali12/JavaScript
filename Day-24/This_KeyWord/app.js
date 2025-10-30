"use strict";

console.log(this);

function f1() {
  console.log(this);
  var ar = () => {
    console.log(this);
  };
  ar();
}
f1();

class Employee {
  constructor(name, id) {
    this.eName = name;
    this.eId = id;
    console.log(this);
  }
}

// let e1 = new Employee("abc", 300);
// console.log(e1);

var std = {
  name: "Sachin",
  demo() {
    console.log("Demo Fn");
    console.log(this.name);
  },
  f1: function () {
    // console.log(this);
    let a1 = () => {
      console.log(this);
    };
    a1();
  },
  arr: () => {
    console.log(this);
  },
};

// std.demo();

std.f1();
// std.arr();

let div = document.querySelector(".container");
div.addEventListener("click", function (e) {
  //   console.log(e.target);
  console.log(this);
});
