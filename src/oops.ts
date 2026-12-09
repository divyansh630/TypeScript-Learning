class Device {
  brand: string;
  used: number;

  constructor(brand: string, used: number) {
    this.brand = brand;
    this.used = used;
  }
}

const deviceDetails = new Device("HP", 2);

console.log(deviceDetails);

class User {
  public name: string;
  private password: string;
  protected email: string;
  readonly userID: number;

  constructor(name: string, password: string, email: string, userID: number) {
    this.name = name;
    this.password = password;
    this.email = email;
    this.userID = userID;
  }

  public displayInfo() {
    console.log(this.name);
    console.log(this.password);
    console.log(this.email);
    console.log(this.userID);
  }
}

const user1 = new User("Alex", "12345", "alex@gmail.com", 101);

console.log(user1.name);

class Admin extends User {
  showEmail() {
    console.log(this.email);
  }
}
const admin1 = new Admin("Alex", "12345", "alex@gmail.com", 101);

admin1.showEmail();
