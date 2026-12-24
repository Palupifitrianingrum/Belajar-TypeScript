import { CustomerType } from "../src/enum";
import type { Customer } from "../src/enum";

describe("Enum", function () {
  it("should support in typescript", function () {
    const customer: Customer = {
      id: 1,
      name: "Palupi",
      type: CustomerType.PLATINUM,
    };

    console.info(customer);
  });
});
