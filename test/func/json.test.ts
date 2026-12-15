import { dialect, testExprWc } from "../test_utils";

describe("json() function", () => {
  it("supports JSON() as plain func_call", () => {
    testExprWc(`JSON(42)`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON(... FORMAT JSON)", () => {
      testExprWc(`JSON( 25 FORMAT JSON )`);
      testExprWc(`JSON( 25 FORMAT JSON ENCODING utf8 )`);
    });

    it("supports JSON(... WITH UNIQUE KEYS )", () => {
      testExprWc(`JSON( 25 WITH UNIQUE)`);
      testExprWc(`JSON( 25 WITH UNIQUE KEYS)`);
      testExprWc(`JSON( 25 WITHOUT UNIQUE)`);
      testExprWc(`JSON( 25 WITHOUT UNIQUE KEYS)`);
    });

    it("supports multiple clauses", () => {
      testExprWc(`JSON(1 + 2 FORMAT JSON WITH UNIQUE)`);
    });
  });
});
