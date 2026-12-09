import { dialect, notDialect, testExpr, testExprWc } from "../test_utils";

describe("trim() function", () => {
  dialect(["postgresql", "plpgsql"], () => {
    it("supports TRIM(arg1, arg2, ...)", () => {
      testExprWc(`TRIM ( a, b, c )`);
    });

    ["", "LEADING", "TRAILING", "BOTH"].forEach((modifier) => {
      it(`supports TRIM(${modifier} ... FROM ...)`, () => {
        testExprWc(`TRIM(${modifier} 'xyz' FROM 'yxTomxx')`);
        testExprWc(`TRIM(${modifier} 'xyz' FROM 'yxTomxx', 'bar', 'baz')`);
      });

      it(`supports TRIM(${modifier} FROM ...)`, () => {
        testExprWc(`TRIM(${modifier} FROM 'yxTomxx')`);
        testExprWc(`TRIM(${modifier} FROM 'yxTomxx', 'bar', 'baz')`);
      });

      it(`supports TRIM(${modifier} ...)`, () => {
        testExprWc(`TRIM(${modifier} 'yxTomxx')`);
        testExprWc(`TRIM(${modifier} 'yxTomxx', 'bar', 'baz')`);
      });
    });
  });

  notDialect(["postgresql", "plpgsql"], () => {
    it("supports ordinary function named TRIM()", () => {
      testExpr(`TRIM('foo', 'bar')`);
    });
  });
});
