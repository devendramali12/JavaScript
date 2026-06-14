//? Promise Static Methods

let p1 = Promise.resolve("resloved");
// console.log(p1);

let p2 = Promise.reject("Rejected");
// console.log(p2);

// p2.then(
//   (value) => {
//     console.log(value);
//   },
//   (reason) => {
//     console.log(reason);
//   }
// );

//! How to fetch data from json file

let data = window.fetch("./data.json");
console.log(data);

let sub = document.querySelector(".sub");

data.then((d) => {
  let final = d.json();
  console.log(final);
  final.then(
    (value) => {
      //! Code to execute after fetcting the data
      console.log(value);
      for (let v of value) {
        let { name, id, age } = v;
        console.log(name, id, age);
        sub.innerHTML += `
      <h4>name : ${name} </h4>
      <h4>Id : ${id}</h4>
      <h4>Age : ${age}</h4>
      `;
      }
    },
    //? Code to handle the error
    (e) => e
  );
});

//? How to Fetch the data from the api

let d = window.fetch("https:// fakestoreapi.com/products");

let tbody = document.querySelector("tbody");

d.then(
  (data) => {
    //   console.log(data);
    let p = data.json();
    p.then(
      (value) => {
        // console.log(value);
        //! Code To Execute After Fetcing the data
        for (let v of value) {
          //   console.log(v);
          let { id, tittle, description, image, price } = v;
          tbody.innerHTML += `
      <tr>
      
      <td>${id}</td>
      <td>${tittle}</td>
      <td>${description}</td>
      <td>${image}</td>
      <td>${price}</td>
      </tr>
      `;
        }
      },
      (e) => e
    );
  },
  (e) => e
);
