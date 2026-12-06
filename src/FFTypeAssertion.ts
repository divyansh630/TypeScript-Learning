import { json } from "node:stream/consumers";

let heroes: string = "5";

let heroesName: number = (heroes as string).length;

console.log(heroesName);

type rangers = {
  name: string;
};

let rangersName = '{"name" : "Black Ranger" }';
let FinalNAme = JSON.parse(rangersName) as rangers;

console.log(FinalNAme);
