import type { Seller } from "../src/seller";
import type { Employee, Manager } from "../src/employee";
import type { Person } from "../src/person";

describe("Interface", function () {
  it("should support in typescript ", function () {
    const seller: Seller = {
      id: 1,
      name: "Toko Handphone",
      nib: "1234",
      npwp: "1234",
    };
    seller.name = "Toko Baju";
    //seller.nib = "5678"; karena readonly, data di assign di awal, jadi ga bisa diubah lagi
    console.info(seller);
  });

  it("should support function interface", function () {
    interface AddFunction {
      (value1: number, value2: number): number; // cara baca = (parameter: tipe data, ...): tipe data keluaran
    }

    // fungsi pakai interface apa sih?
    // biar kalau dipakai berulang2 ga perlu ngetik panjang2
    // ga perlu deklarasi terus
    // tapi ya itu kek cetakan
    // jadi isi setiap object sama

    const add: AddFunction = (value1: number, value2: number): number => {
      return value1 + value2;
    };

    expect(add(2, 2)).toBe(4);
  });

  it("should support indexable interface", function () {
    interface StringArray {
      [index: number]: string;
    }

    const names: StringArray = ["Palupi", "Fitria", "Ningrum"];
    console.info(names);
  });

  it("should support indexable interface for non number index", function () {
    interface Map {
      [index: string]: string;
    }

    const subMap: Map = {
      name: "Palupi",
      address: "Indonesia",
    };

    expect(subMap["name"]).toBe("Palupi");
    expect(subMap["address"]).toBe("Indonesia");
  });

  it("should support extends interface", function () {
    const employee: Employee = {
      id: "1",
      name: "Palupi",
      division: "IT",
    };

    console.info(employee);

    const manager: Manager = {
      id: "2",
      name: "Fitria",
      division: "Marketing",
      numberOfEmployee: 3,
    };

    console.info(manager);
  });

  it("should support function in interface", function () {
    const person: Person = {
      name: "Palupi",
      sayHello: function (name: string): string {
        return `Hello ${name}, my name is ${this.name}`;
      },
    };

    console.info(person.sayHello("Palupi"));
  });

  it("should support intersection types", function () {
    interface HasName {
      name: string;
    }

    interface HasId {
      id: string;
    }

    type Domain = HasId & HasName;

    const domain: Domain = {
      id: "1",
      name: "Palupi",
    };

    console.info(domain);
  });

  it("should support type assertions", function () {
    const person: any = {
      name: "Palupi",
      age: 30,
    };

    const person2: Person = person as Person;
    console.info(person2);
  });
});

// kalau di compile nanti hilang source codenya
// karena ini tipe data yang cuma ada di typescript, ga ada di js
