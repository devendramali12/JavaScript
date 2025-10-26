var std = {
  name: "Devendra",
  id: 956,
  fn: function () {
    console.log("demo fn");
  },
  arr: () => {
    console.log("arrow fn");
  },
  skills: ["js", "java"],
  id: 60,
  setname() {
    console.log("Setname Function");
  },
  address: {
    location: "JSpider Thane",
    pinCode: 400601,
  },
};
// console.log(std.name);
// std.percentage = 90;
// console.log(std.percentage);

std["name"] = "abc";
delete std.id;
delete std["name"];
// console.log(std);
// console.log(std.name);
// console.log(std.skills[1]);
// console.log(std.address.pinCode);
// std.arr();
// std.setname();

// console.log(std["skills"][1]);
// std["setname"]();
// std["fn"]();

console.log(std.percentage); //! Undefined
console.log(std.address.location);
