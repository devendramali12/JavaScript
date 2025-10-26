//? Target a paragraph tag by its id and change its text into hello world after 2 sec

let p = document.getElementById("para");
setTimeout(() => {
  p.innerText = "Hello World";
}, 2000);

//? Target all li tag and print there text content in console using loop

let listitem = document.querySelectorAll("li");
for (let items of listitem) {
  console.log(items.textContent);
}

//? Create a new div element with a text " new container " and append it inside a body tag

// Create a new div element
let div = document.createElement("div");

// Set the text content
div.textContent = "new container";

// Append it inside the body
document.body.appendChild(div);

//? Create a <ul> </ul> with 5 <li></li> dyanamically using loop

// Create a new ul element
let ul = document.createElement("ul");

// Use a loop to create 5 li elements
for (let i = 1; i <= 5; i++) {
  let li = document.createElement("li"); // create <li>
  li.textContent = "List item " + i; // set text
  ul.appendChild(li); // add li inside ul
}

// Append the ul to the body
document.body.appendChild(ul);

//? Use QuerySelector all method to select all paragraph tag and set there color to blue using style property and foreach()

// Select all paragraph tags
let paragraphs = document.querySelectorAll("p");

// Loop through each paragraph using forEach
paragraphs.forEach((p) => {
  p.style.color = "blue"; // set text color to blue
});

//! Change the innerhtml of div container to include bold and italic text

// let div = document.querySelector("#container");

// Change the innerHTML with bold and italic text
div.innerHTML = "<b>Bold Text</b> and <i>Italic Text</i>";

//? Create a slideshow of images for 2 sec

let images = ["m1.jpg", "m2.jpg", "m3.jpg", "m4.jpg", "m5.jpg"];

let index = 0;
let slide = document.querySelector("#slideshow");

setInterval(() => {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slide.src = images[index];
}, 2000); // changes every 2 seconds
