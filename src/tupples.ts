const userInfo: [string, number, string?] = ["Diana", 21, "Premium User"];

let userInfo2: [name: string, age: number, PremiumUser: boolean] = [
  "Alex",
  24,
  false,
];
userInfo2 = ["Alex", 25, true];

let userInfo3: readonly [string, number, boolean] = ["Bryan", 30, true];

console.log(userInfo);
console.log(userInfo2);
console.log(userInfo3);
