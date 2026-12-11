interface User {
  name: string;
  age: number;
}

interface User {
  address: string;
}

const UserDetails: User = {
  name: "john",
  age: 24,
  address: "97 A Park Street",
};

console.log(UserDetails);
