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
    let human: [string, number] = ["Palupi", 21];
    /*const avengersz: [...string[], ...number[]] = [
      "Iron Man",
      "Thor",
      "Captain America",
      1,
      2,
      3,
    ]; ga valdi cuk */

    const avengers: [string[], number[]] = [
      ["Iron Man", "Thor", "Captain America"],
      [1, 2, 3],
    ];

    const avengersz: (string | number)[] = [
      "Iron Man",
      1,
      "Thor",
      "Captain America",
      1,
      2,
      3,
    ];

    const avengerszz: [string, string, string, ...number[]] = [
      "Iron Man",
      "Thor",
      "Captain America",
      1,
      2,
      3,
    ];

    human[0] = "Sue Storm";
    human[1] = 40;
    console.info(person[0]);
  });
});
