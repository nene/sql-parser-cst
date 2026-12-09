import { dialect, testExpr, testExprWc } from "../test_utils";

describe("substring() function", () => {
  it("supports ordinary function named SUBSTRING()", () => {
    testExpr(`SUBSTRING ( 'foobar', 3, 2 )`);
  });

  dialect(["postgresql", "plpgsql", "mysql", "mariadb"], () => {
    it("supports SUBSTRING(text FROM int FOR int)", () => {
      testExprWc(`SUBSTRING(text FROM 1 FOR 3)`);
    });

    it("supports SUBSTRING(text FROM int)", () => {
      testExprWc(`SUBSTRING(text FROM 1)`);
    });

    it("supports SUBSTRING(text SIMILAR text ESCAPE text)", () => {
      testExprWc(`SUBSTRING(text SIMILAR '%#"o_a#"_' ESCAPE '#')`);
    });
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports SUBSTRING(text FOR int FROM int)", () => {
      testExprWc(`SUBSTRING(text FOR 3 FROM 1)`);
    });

    it("supports SUBSTRING(text FOR int)", () => {
      testExprWc(`SUBSTRING(text FOR 1)`);
    });

    it("supports SUBSTRING(text SIMILAR text ESCAPE text)", () => {
      testExprWc(`SUBSTRING(text SIMILAR '%#"o_a#"_' ESCAPE '#')`);
    });
  });
});
