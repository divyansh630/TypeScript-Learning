function Bottles<first, second>(a: first, b: second): [first, second] {
  return [a, b];
}

console.log(Bottles("milton", { price: 999 }));
