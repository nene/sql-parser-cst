import { dialect, testExprWc } from "../test_utils";

describe("json_object() function", () => {
  it("supports JSON_OBJECT() as plain func_call", () => {
    testExprWc(`JSON_OBJECT('{a, 1, b, "def", c, 3.5}')`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_OBJECT(key: val, key: val)", () => {
      testExprWc(`JSON_OBJECT( 'key1': 25, 'key2': 42 )`);
    });

    it("supports JSON_OBJECT(key VALUE val, key VALUE val)", () => {
      testExprWc(`JSON_OBJECT( 'key1' VALUE 25, 'key2' VALUE 42 )`);
    });

    it("supports JSON_OBJECT(key VALUE val FORMAT JSON)", () => {
      testExprWc(`JSON_OBJECT( 'key1' VALUE 25 FORMAT JSON )`);
    });

    it("supports JSON_OBJECT(key VALUE val FORMAT JSON ENCODING ...)", () => {
      testExprWc(`JSON_OBJECT( 'key1' VALUE 25 FORMAT JSON ENCODING utf8 )`);
    });
  });
});
