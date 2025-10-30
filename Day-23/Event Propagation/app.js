let gp = document.querySelector(".gp");
let p = document.querySelector(".p");
let c = document.querySelector(".c");

document.addEventListener(
  "click",
  (e) => {
    console.log("Dcoument Clicked");
    console.log(e.eventPhase);
  },
  false
);

gp.addEventListener("click", (e) => {
  console.log("gp clicked");
  console.log(e.eventPhase);
});

p.addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("parent clicked");
  console.log(e.eventPhase);
});

c.addEventListener("click", (e) => {
  e.stopImmediatePropagation();
  console.log("child clicked");
  console.log(e.eventPhase);
});

c.addEventListener("click", (e) => {
  console.log("Child Clikced 2nd Time");
});
