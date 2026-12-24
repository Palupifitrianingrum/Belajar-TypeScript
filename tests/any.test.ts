describe("Any", function () {
  it("should support in typescript", function () {
    const person: any = {
      id: 1,
      name: "Palupi Fitria Ningrum",
      age: 30,
    };

    person.age = "30";
    person.address = "Wakanda";

    console.info(person);
  });
});
