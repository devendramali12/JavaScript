let h1 = document.querySelector(".head");
h1.setAttribute("title", "HYPERTEXT MARKUP LANGUAGE");
h1.setAttribute("id", "heading_content");

let audio = document.querySelector("audio");
// audio.setAttribute("controls", "null");
// audio.setAttribute("controls", "");

let srcvalue = audio.getAttribute("src");
console.log(srcvalue);

audio.removeAttribute("id");

console.log(audio.hasAttribute("src"));
console.log(audio.hasAttribute("id"));

let s1 = document.querySelector("span");
console.log(s1);

s1.id = "head";
s1.title = "span container";
s1.className = "demo";
s1.style.background = "pink";

s1.className = "active";
s1.setAttribute("class", "focus");

//! classlist
s1.classList.add("s1", "demo", "active", "focus", "link");
s1.classList.remove("focus", "active");

console.log(s1.classList.contains("focus"));
s1.classList.replace("link", "Visited");

let r1 = s1.classList.toggle("focus");
console.log(r1);

let container = document.querySelector(".container");
window.setInterval(() => {
  let test = container.classList.toggle("color");
  if (test) container.style.background = "pink";
  else container.style.background = "none";
}, 1000);
