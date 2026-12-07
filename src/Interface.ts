interface CoffeeSize {
  size: "small" | "medium" | "large";
}

class Coffee implements CoffeeSize {
  size: "small" | "medium" | "large" = "large";
}
const myCoffee = new Coffee();

console.log(myCoffee.size);
