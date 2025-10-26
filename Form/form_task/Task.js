let form = document.querySelector(".form-control");

let firstname = document.querySelector("#firstname");
let lastname = document.querySelector("#lastname");

form.onsubmit = (e) => {
  e.preventDefault();
  let data = new FormData(form);
  console.log(data);
  let finaldata = Object.fromEntries(data);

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
