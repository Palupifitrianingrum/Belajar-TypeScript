import type { Seller } from "../src/seller";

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
  });
});

// kalau di compile nanti hilang source codenya
// karena ini tipe data yang cuma ada di typescript, ga ada di js
