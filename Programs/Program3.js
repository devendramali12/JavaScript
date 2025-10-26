//! Palindrome String Programs
let str = "mom";
let temp = str;
let rev = "";

for (let i = 0; i < str.length; i++) {
  rev = str.charAt(i) + rev;
}
// console.log(rev);
if (temp == rev) {
  console.log("The Given String Is Palindrome String");
} else {
  console.log("The String is not a palindrome");
}

//? Count the number for vowel letters in string
{
  let str = "Devendra";
  let count = 0;
  let vowels = "aeiouAEIOU";

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str.charAt(i))) {
      count++;
    }
  }
  console.log("The number of vowles are " + count);
}

//? Count the length of string without length property

{
  let str = "Devendra";
  let count = 0;
  for (let i = 0; ; i++) {
    if (str[i] === undefined) {
      break;
    }
    count++;
  }
  console.log("The Length Of String Is :- " + count);
}
//? Replace all the Spaces in String With Hypane
{
  let str = "Devendra Mali";
  for (let i = 0; i < str.length; i++) {
    let ch = str.charAt[i];
    if (ch === 32) {
      ch = 45;
    }
  }
  console.log(str);
}
