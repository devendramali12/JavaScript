function f1(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
let r1 = f1(10)(20)(30);
console.log(r1);
