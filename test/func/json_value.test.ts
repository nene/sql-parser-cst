import { dialect, testExprWc } from "../test_utils";

// The arguments of this function are subset of JSON_QUERY()
describe("json_value() function", () => {
  it("supports JSON_VALUE() as plain func_call", () => {
    testExprWc(`JSON_VALUE('{"a": 1}', 'a')`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_VALUE(... FORMAT JSON)", () => {
      testExprWc(`JSON_VALUE('{}' FORMAT JSON, 'blah')`);
      testExprWc(`JSON_VALUE('{}' FORMAT JSON ENCODING utf8, 'blah')`);
    });

    it("supports JSON_VALUE(... PASSING)", () => {
      testExprWc(`JSON_VALUE( '{}', '$x' PASSING 2 AS x)`);
      testExprWc(`JSON_VALUE( '{}', '$x,$y' PASSING 1 AS x, 2 + 3 AS y)`);
    });

    it("supports JSON_VALUE(... RETURNING)", () => {
      testExprWc(`JSON_VALUE( '{}', '$x' RETURNING INT)`);
      testExprWc(`JSON_VALUE( '{}', '$x' RETURNING INT FORMAT JSON)`);
      testExprWc(`JSON_VALUE( '{}', '$x' RETURNING INT FORMAT JSON ENCODING UTF8)`);
    });

    it("supports JSON_VALUE(... ON ERROR)", () => {
      testExprWc(`JSON_VALUE( '{}', 'a' TRUE ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' FALSE ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' NULL ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' UNKNOWN ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' ERROR ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY ARRAY ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY OBJECT ON ERROR)`);
      testExprWc(`JSON_VALUE( '{}', 'a' DEFAULT 123 ON ERROR)`);
    });

    it("supports JSON_VALUE(... ON EMPTY)", () => {
      testExprWc(`JSON_VALUE( '{}', 'a' TRUE ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' FALSE ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' NULL ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' UNKNOWN ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' ERROR ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY ARRAY ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' EMPTY OBJECT ON EMPTY)`);
      testExprWc(`JSON_VALUE( '{}', 'a' DEFAULT 123 ON EMPTY)`);
    });

    it("supports JSON_VALUE(... ON EMPTY .. ON ERROR)", () => {
      testExprWc(`JSON_VALUE( '{}', 'a' TRUE ON EMPTY FALSE ON ERROR)`);
    });

    it("supports multiple clauses", () => {
      testExprWc(
        `JSON_VALUE(JSONB '{}' FORMAT JSON, '$x' PASSING 1 as x RETURNING INT ERROR ON ERROR)`
      );
    });
  });
});
