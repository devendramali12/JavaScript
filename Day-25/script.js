// async function and await keyword

async function demo() {
  try {
    console.log("Hello World");
    let x = 30;
    console.log(x);
    const c = 9;
    console.log(c);
    c = 10000;
    console.log("end");
    return 100;
  } catch (e) {
    console.log(e);
    console.log("error");
  } finally {
    console.log("finallay block");
  }
}

// demo();

let n1 = demo();
console.log("Hello");
console.log(n1);

n1.then(
  (d) => {
    console.log(d);
  },
  (e) => {
    console.log(e);
    console.log("error");
  }
);

let p1 = Promise.resolve("resloved");
let arr = async () => {
  try {
    console.log("start");
    await p1;
    console.log("end");
    console.log("finished");
    return "promise resloved";
  } catch (e) {
    console.log("error");
  }
};
arr();
console.log("Hello World");

//how to fetch data from api

async function fetchApiData() {
  try {
    let data = await window.fetch("https://fakestoreapi.com/products");
    let finalData = await data.json();
    console.log(finalData);
  } catch {
    console.log("error");
  }
}
fetchApiData();
