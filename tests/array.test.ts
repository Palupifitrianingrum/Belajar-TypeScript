describe("Array", function () {
  it("should same with javascript", function () {
    const names: string[] = ["eko", "budi", "joko"];
    const values: number[] = [1, 2, 3];
    const hobbies: ReadonlyArray<string> = ["Membaca", "Menulis"];

    console.info(names);
    console.info(values);
    console.info(hobbies[0]);
  });

  it("should support tuple", function () {
    const person: readonly [string, string, number] = ["Palupi", "Fitria", 11];

    console.info(person[0]);
  });
});
