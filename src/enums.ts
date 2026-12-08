enum CarBrand {
  first = "Buggati",
  second = "Pagani",
  third = "Mercedes",
}

enum CarID {
  first = 123,
  second = 203,
  third = 435,
}

function Cars(Brand: CarBrand, ID: CarID) {
  console.log(`Car Brand: ${Brand}`);
  console.log(`Car ID: ${ID}`);
}

Cars(CarBrand.first, CarID.first);
Cars(CarBrand.second, CarID.second);
Cars(CarBrand.third, CarID.third);
