describe("Union Type", function () {
  it("should support in Typescript", function () {
    let sample: number | string | boolean = "Palupi";
    console.info(sample);

    sample = 11;
    console.info(sample);

    sample = true;
    console.info(sample);

    let sample2: number[] | string | boolean[] = [1, 2, 3];
    console.info(sample2);

    sample2 = "Fitria";
    console.info(sample2);
    //ga bisa pakai const ya karena kalau udah deklarasi ga boleh ganti nilai
  });
});
