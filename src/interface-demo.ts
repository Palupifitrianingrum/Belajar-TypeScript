interface Person {
  name: string;
  sayHello(name: string): string;
}

const person: Person = {
  name: "Palupi",

  sayHello: function (name: string): string {
    return `Hello ${name}, my name is ${this.name}`;
  },
};

// PROGRAM UTAMA
console.info("Hello World!");
console.info("Welcome Palupi!");

console.info(person.sayHello("Sailendra"));
console.info(person.sayHello("Fitria"));
