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

  it("should support typeof operator", function () {
    function process(value: number | string | boolean) {
      if (typeof value === "string") {
        return value.toUpperCase();
      } else if (typeof value === "number") {
        return value + 2;
      } else {
        return !value;
      }
    }

    expect(process("Palupi")).toBe("PALUPI");
    expect(process(100)).toBe(102);
    expect(process(true)).toBe(false);
  });
});
