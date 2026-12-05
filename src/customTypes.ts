type Cars = {
  model: string;
  price: number;
};

function isCars(obj: any): obj is Cars {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.model === "string" &&
    typeof obj.price === "number"
  );
}

function purchasingCars(item: Cars | string) {
  if (isCars(item)) {
    return `purchasing ${item.model} in ${item.price} `;
  }
  return `choosing car ${item}`;
}

console.log(purchasingCars("bmw"));
console.log(purchasingCars({ model: "bmw", price: 50000 }));
