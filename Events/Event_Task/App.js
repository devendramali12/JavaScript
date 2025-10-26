//Q1
let button = document.querySelector("#btn");

button.onclick = (event) => {
  console.log(event);
  button.style.background = "pink";
};

//Q2
let btn1 = document.querySelector("#btn1");
let para = document.querySelector("#para");

btn1.onclick = (event) => {
  console.log(event);
  para.innerHTML =
    "Kohli has received many accolades for his performances in cricket. He won the ICC ODI Player of the Year award four times in 2012, 2017, 2018, and 2023. He also won the Sir Garfield Sobers Trophy, given to the ICC Cricketer of the Year, on two occasions, in 2017 and 2018 respectively. In 2018, he became the first player to win both ICC ODI and Test Player of the Year awards in the same year. Also, he was named the Wisden Leading Cricketer in the World for three consecutive years, from 2016 to 2018. At the national level, Kohli was honoured with the Arjuna Award in 2013, the Padma Shri in 2017, and India's highest sporting honour, the Khel Ratna award, in 2018.";
};
// Q3
let btn2 = document.querySelector("#btn2");
let cont = document.querySelector(".cont1");

btn2.onclick = (event) => {
  console.log(event);
  cont.style.border = "none";
};
//Q4
let para2 = document.querySelector("#para2");
let btn3 = document.querySelector("#btn3");
let btn4 = document.querySelector("#btn4");

btn3.onclick = (event) => {
  console.log(event);
  para2.style.fontSize = "100px";
};
btn4.onclick = (event) => {
  console.log(event);
  para2.style.fontSize = "40px";
};

//Q5
let pic = document.querySelector("#pic");

pic.addEventListener("mouseover", (e) => {
  e.target.style.transform = "scale(1.2)";
  e.target.style.transition = "transform 0.3s ease";
});
pic.addEventListener("mouseout", (e) => {
  e.target.style.transform = "scale(1)";
});

//Q6
let countDisplay = document.querySelector("#count");
let btnAdd = document.querySelector("#btn5");
let btnSub = document.querySelector("#btn6");
let btnReset = document.querySelector("#btn7");

let count = 0;
countDisplay.textContent = count;

btnAdd.onclick = () => {
  count++;
  countDisplay.textContent = count;
};

btnSub.onclick = () => {
  count--;
  countDisplay.textContent = count;
};

btnReset.onclick = () => {
  count = 0;
  countDisplay.textContent = count;
};
