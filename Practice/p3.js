// //? Array Destructuring

// let ar = [10, 20, 30, 40, 50, 60, 70, 80, 90];

// let [a, b, c, ...d] = ar;
// // console.log(a);
// // console.log(b);
// // console.log(c);
// // console.log(d);

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let [first, second, third, ...remain] = arr;
// // console.log(first);
// // console.log(second);
// // console.log(third);
// console.log(remain);
// console.log(typeof remain);

// let arr2 = ["String", false, true, 235.202];
// let [one, two, ...rem] = arr2;
// // console.log(one);
// // console.log(two);
// console.log(rem);
// // console.log(typeof one);
// console.log(typeof rem);

// let c1 = [10, 20, 30, 40, 50];
// console.log(typeof c1);

// let employee = {
//   empname: "Ravi",
//   empid: 123,
//   dep: "IT",
//   sal: 2500,
//   skills: ["JS", "Java", "sql"],
// };

// let [empname, dep, sal, ...others] = employee;
// console.log(empname);
// console.log(dep);
// console.log(sal);
// console.log(others);

// let t1 = setTimeout(() => {
//   console.log("Message shown after 4 seconds !!");
// }, 4000);

// console.log("Timer Id :- " + t1);

// let t2 = setTimeout(() => {
//   console.log("Hey i am setTimeout , I will execute after 6 sec");
// }, 6000);

// console.log("Timer Id " + t2);

// let msginterval = setInterval(() => {
//   console.log("Learning Javascript.......");
// }, 2000);

// console.log(msginterval);

// setTimeout(() => {
//   clearInterval(msginterval);
//   console.log("Stopped printing messgases");
// }, 8000);

// let count = 1;
// let t2 = setInterval(() => {
//   console.log("count :- " + count);
//   count++;

//   if (count > 5) {
//     clearInterval(t2);
//     console.log("Interval stopped after 5 counts");
//   }
// }, 1000);

let i = 1;

let timer = setInterval(() => {
  console.log(i);
  i++;

  if (i > 12) {
    clearInterval(timer);
    console.log("Finished Printing Numbers");
  }
}, 1000);
