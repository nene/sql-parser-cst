import { dialect, notDialect, testExprWc, testWc } from "../test_utils";

// The arguments of this function are subset of JSON_QUERY()
describe("json_table() function", () => {
  notDialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_TABLE() as plain func_call", () => {
      testExprWc(`JSON_TABLE('{"a": 1}', 'a')`);
    });
  });

  dialect(["postgresql", "plpgsql"], () => {
    it.skip("supports JSON_TABLE() in SELECT FROM", () => {
      testWc(`SELECT * FROM JSON_TABLE('{}', 'a' COLUMNS(id INT) )`);
    });

    it("supports JSON_TABLE(... COLUMNS (...) )", () => {
      testExprWc(`JSON_TABLE('{}', 'a' COLUMNS ( id INT, name TEXT ) )`);
    });

    it("supports JSON_TABLE(... FORMAT JSON)", () => {
      testExprWc(`JSON_TABLE('{}' FORMAT JSON, 'blah' COLUMNS(id INT))`);
      testExprWc(`JSON_TABLE('{}' FORMAT JSON ENCODING utf8, 'blah' COLUMNS(id INT))`);
    });
  });
});
