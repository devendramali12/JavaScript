let std = {
  name: "ABC",
  id: 80,
  skills: ["SQL", "python"],
  percentage: 70,
};

let str = JSON.stringify(std);
console.log(str);
console.log(typeof str);

let parse = JSON.parse(str);
console.log(parse);
