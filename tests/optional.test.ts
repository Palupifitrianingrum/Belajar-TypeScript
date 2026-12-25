describe("Optional Parameter", function () {
  it("should support null and undefined", function () {
    function sayHello(name?: string) {
      if (name) {
        console.info(`Hello ${name}`);
      } else {
        console.info("Hello");
      }
    }
    // fungsi di atas hanya bisa menerima string dan undefined alias langsung enter
    // kalau langsung null itu ga bisa
    // kalau mau bisa dibikin function sayHello(name?: string | null)
    // nanti dipanggil pkai console.info(null) bisa
    // terus kalau mau semua tipe data masuk bisa pakai any
    // kayak gini nantinya function sayHello(name?: any)

    sayHello("Eko");
    const name: string | undefined = undefined;
    sayHello(name);
  });
});
