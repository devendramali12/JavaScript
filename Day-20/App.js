//? Destructing

let ar = [10, 20, 30, 40, 50];
var [a, b, ...c] = ar;
console.log(b);
console.log(c);

let degree = "B.Tech";

let std = {
  name: "abc",
  id: 901,
  skills: ["Js", "java"],
  degree: "B.E",
  percentage: 70,
};

const { degree: sDegree, skills, ...x } = std;
console.log(x);
console.log(degree);
console.log(sDegree);

//? setTimeout () and setInterval ():

let r1 = window.setTimeout(
  function (...a) {
    console.log(a);
    console.log("exeuted after 5 seconds");
  },
  3000,
  10,
  20,
  40
);

console.log(r1);

window.setInterval(
  (x, y) => {
    console.log(x, y);
    console.log("end");
    document.writeln("javascript" + "<br />");
  },
  2000,
  "js",
  "java"
);
console.log(r2);

// clearTimeout(r1);

setTimeout(() => {
  clearInterval(r2);
}, 10000);
