// let textArea = document.querySelector("#message");
// console.log(textArea);

// textArea.onkeyup = function (event) {
//   console.log("hi");
//   console.log(event);
//   console.log(event.target.value);
//   console.log(textArea.value);
// };

// textArea.addEventListener("keydown", (e) => {
//   console.log(e);
// });
// textArea.addEventListener("keypress", (e) => {
//   console.log(e);
// });

//! Form :-
let form = document.querySelector(".form-control");

let userInput = document.getElementById("username");
let passInput = document.getElementById("password");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();
//   console.log(e);
//   console.log("hello");
//   console.log(userInput.value);
//   console.log(passInput.value);
// });

form.onsubmit = function (e) {
  e.preventDefault();
  let data = new FormData(form);
  console.log(data);
  let finaldata = Object.fromEntries(data);
  //   console.log(finaldata);

  let skillsdata = data.getAll("skills");
  //   console.log(skillsData);
  finaldata.skills = skillsdata;
  console.log(finaldata);
};

let percentage = document.querySelector("#percentage");
let span = document.querySelector(".display");

percentage.oninput = (e) => {
//   console.log(e.target.value);
  span.innerHTML = e.target.value;
};

// percentage.onchange = (e) => {
  //   console.log(e.target.value);
//   span.innerHTML = e.target.value;
// };
