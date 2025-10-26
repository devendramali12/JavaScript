let div = document.querySelector(".container");

// div.onclick = (event) => {
//   console.log(event);
//   console.log("hello world");
//     window.alert("Alert msg");
//   div.style.background = "pink";
// };

// div.addEventListener("click", function (e) {
//   console.log(e);
//   e.target.style.background = "red";
//   this.style.background = "pink";
// });

// function handleClick(event) {
//   console.log(event);
//   div.style.background = "blue";
// }

div.addEventListener("mouseover", (e) => {
  console.log(e);
  e.target.style.background = "red";
});
div.onmouseout = function (e) {
  console.log(e);
  e.target.style.background = "none";
};
