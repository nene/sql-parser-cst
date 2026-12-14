import { dialect, testExprWc } from "../test_utils";

describe("json_array() function", () => {
  it("supports plain parameter lists", () => {
    testExprWc(`JSON_ARRAY(1, 2, true, 'Hello')`);
  });

  it("supports empty parameter lists", () => {
    testExprWc(`JSON_ARRAY()`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_ARRAY(expr FORMAT JSON)", () => {
      testExprWc(`JSON_ARRAY( 25 FORMAT JSON, 26 + 1 FORMAT JSON ENCODING utf8 )`);
    });

    it("supports JSON_ARRAY(... {NULL | ABSENT} ON NULL)", () => {
      testExprWc(`JSON_ARRAY(1, 2 NULL ON NULL)`);
      testExprWc(`JSON_ARRAY(1, 2 ABSENT ON NULL)`);
    });

    it("supports JSON_ARRAY(... RETURNING)", () => {
      testExprWc(`JSON_ARRAY(1, 2 RETURNING INT)`);
      testExprWc(`JSON_ARRAY(1, 2 RETURNING TEXT FORMAT JSON)`);
      testExprWc(`JSON_ARRAY(1, 2 RETURNING TEXT FORMAT JSON ENCODING utf8)`);
    });

    it("supports JSON_ARRAY(query)", () => {
      testExprWc(`JSON_ARRAY(SELECT 1 FROM tbl)`);
    });

    it("supports JSON_ARRAY(query ... RETURNING)", () => {
      testExprWc(`JSON_ARRAY(SELECT 1 FROM tbl RETURNING INT)`);
    });

    // Undocumented syntax, but supported by PostgreSQL parser
    it.skip("supports JSON_ARRAY(query ... FORMAT JSON)", () => {
      testExprWc(`JSON_ARRAY(SELECT 1 FROM tbl FORMAT JSON)`);
    });

    it("supports JSON_ARRAY(RETURNING)", () => {
      testExprWc(`JSON_ARRAY(RETURNING INT)`);
    });
  });
});
