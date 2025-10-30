let p1 = new Promise((resloved, rejected) => {
  let datafetch = false;
  if (datafetch) resloved({}, {}, {});
  else rejected("Promise Rejcted");
});

console.log(p1);
