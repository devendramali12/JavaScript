let p1 = new Promise((resloved, rejected) => {
  let datafetch = false;
  if (datafetch) resloved({}, {}, {});
  else rejected("Promise Rejcted");
});

console.log(p1);

p1.then((data) => {
  //! Tasks which we want to perform if the promise is resloved
  console.log(data);
  console.log("resloved");
})
  .catch((reason) => {
    //! Tasks which we want to perform if the promise is rejected
    console.log(reason);
    console.log("rejected");
  })
  .finally(() => {
    console.log("It will get executed for both reslove and reject");
  });

let p2 = new Promise(function (a, b) {
  setTimeout(() => {
    console.log("resloved");
    a("promise reslove successfully");
  }, 2000);

  setTimeout(() => {
    // console.log("Rejected")
    b("rejected promise");
  }, 2001);
});

p2.then((data) => {
  console.log(data);
  (e) => {
    console.log(e);
  };
});
