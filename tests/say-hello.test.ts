import { sayHello } from "../src/say-hello";

describe("sayHello", function () {
  it("should return Hello Palupi", function () {
    expect(sayHello("Palupi")).toBe("Hello Palupi");
  });
});
