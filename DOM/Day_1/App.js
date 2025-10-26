console.log(window);
console.log(window.document);
console.log(window.document.URL);
console.log(window.document.location.href);
console.log(document.location.port);
console.log(document.location.protocol);
console.log(document.location.hostname);
console.log(document.links);
console.log(document.body);

let h1 = document.getElementById("head");
console.log(h1);
let para = document.getElementById("para");
console.log(para);

setTimeout(() => {
  h1.style.background = "Green";
  h1.style.color = "White";
  para.innerHTML =
    " Tendulkar took up cricket at the age of eleven, made his Test match debut on 15 November 1989 against Pakistan in Karachi at the age of sixteen, and went on to represent Mumbai domestically and India internationally for over 24 years.[11] In 2002, halfway through his career, Wisden ranked him the second-greatest Test batsman of all time, behind Don Bradman, and the second-greatest ODI batsman of all time, behind Viv Richards.[12] The same year, Tendulkar was a part of the team that was one of the joint-winners of the 2002 ICC Champions Trophy. Later in his career, Tendulkar was part of the Indian team that won the 2011 Cricket World Cup, his first win in six World Cup appearances for India.[13] He had previously been named Player of the Tournament at the 2003 World Cup.";
  para.style.background = "Black";
  para.style.color = "White";
}, 4000);
