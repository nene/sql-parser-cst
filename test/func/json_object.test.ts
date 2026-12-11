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

    it("supports JSON_OBJECT(... FORMAT JSON)", () => {
      testExprWc(`JSON_OBJECT( 'key1': 25 FORMAT JSON )`);
      testExprWc(`JSON_OBJECT( 'key1': 25 FORMAT JSON, 'key2': 26 FORMAT JSON )`);
    });

    it("supports JSON_OBJECT(... FORMAT JSON ENCODING ...)", () => {
      testExprWc(`JSON_OBJECT( 'key1': 25 FORMAT JSON ENCODING utf8 )`);
      testExprWc(`
        JSON_OBJECT(
          'key1': 25 FORMAT JSON ENCODING utf16,
          'key2': 26 FORMAT JSON ENCODING utf7
        )`);
    });

    it("supports JSON_OBJECT(... {NULL | ABSENT} ON NULL)", () => {
      testExprWc(`JSON_OBJECT('key1': 25 NULL ON NULL)`);
      testExprWc(`JSON_OBJECT('key1': 25 ABSENT ON NULL)`);
    });

    it("supports JSON_OBJECT(... WITH UNIQUE KEYS )", () => {
      testExprWc(`JSON_OBJECT('key1': 25 WITH UNIQUE)`);
      testExprWc(`JSON_OBJECT('key1': 25 WITH UNIQUE KEYS)`);
      testExprWc(`JSON_OBJECT('key1': 25 WITHOUT UNIQUE)`);
      testExprWc(`JSON_OBJECT('key1': 25 WITHOUT UNIQUE KEYS)`);
    });

    it("supports JSON_OBJECT(... RETURNING )", () => {
      testExprWc(`JSON_OBJECT('key1': 25 RETURNING INT)`);
      testExprWc(`JSON_OBJECT('key1': 25 RETURNING TEXT FORMAT JSON)`);
      testExprWc(`JSON_OBJECT('key1': 25 RETURNING TEXT FORMAT JSON ENCODING utf8)`);
    });

    it("supports empty key-value list", () => {
      testExprWc(`JSON_OBJECT ( )`);
    });

    it("supports empty key-value list followed by clauses", () => {
      testExprWc(`JSON_OBJECT(NULL ON NULL WITH UNIQUE RETURNING TEXT)`);
    });
  });
});
