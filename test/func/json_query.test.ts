import { dialect, testExprWc } from "../test_utils";

// The arguments of this function are superset of JSON_QUERY() and JSON_VALUE()
describe("json_query() function", () => {
  it("supports JSON_QUERY() as plain func_call", () => {
    testExprWc(`JSON_QUERY('{"a": 1}', 'a')`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_QUERY(... FORMAT JSON)", () => {
      testExprWc(`JSON_QUERY('{}' FORMAT JSON, 'blah')`);
      testExprWc(`JSON_QUERY('{}' FORMAT JSON ENCODING utf8, 'blah')`);
    });

    it("supports JSON_QUERY(... PASSING)", () => {
      testExprWc(`JSON_QUERY( '{}', '$x' PASSING 2 AS x)`);
      testExprWc(`JSON_QUERY( '{}', '$x,$y' PASSING 1 AS x, 2 + 3 AS y)`);
    });

    it("supports JSON_QUERY(... RETURNING)", () => {
      testExprWc(`JSON_QUERY( '{}', '$x' RETURNING INT)`);
      testExprWc(`JSON_QUERY( '{}', '$x' RETURNING INT FORMAT JSON)`);
      testExprWc(`JSON_QUERY( '{}', '$x' RETURNING INT FORMAT JSON ENCODING UTF8)`);
    });

    it("supports JSON_QUERY(... WRAPPER)", () => {
      testExprWc(`JSON_QUERY( '{}', 'a' WITHOUT WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITHOUT ARRAY	WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH ARRAY WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH CONDITIONAL WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH CONDITIONAL ARRAY WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH UNCONDITIONAL WRAPPER)`);
      testExprWc(`JSON_QUERY( '{}', 'a' WITH UNCONDITIONAL ARRAY WRAPPER)`);
    });

    it("supports JSON_QUERY(... {KEEP | OMIT} QUOTES)", () => {
      testExprWc(`JSON_QUERY( '{}', 'a' KEEP QUOTES)`);
      testExprWc(`JSON_QUERY( '{}', 'a' OMIT QUOTES)`);
      testExprWc(`JSON_QUERY( '{}', 'a' KEEP QUOTES ON SCALAR STRING)`);
      testExprWc(`JSON_QUERY( '{}', 'a' OMIT QUOTES ON SCALAR STRING)`);
    });

    it("supports JSON_QUERY(... ON ERROR)", () => {
      testExprWc(`JSON_QUERY( '{}', 'a' TRUE ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' FALSE ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' NULL ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' UNKNOWN ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' ERROR ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY ARRAY ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY OBJECT ON ERROR)`);
      testExprWc(`JSON_QUERY( '{}', 'a' DEFAULT 123 ON ERROR)`);
    });

    it("supports JSON_QUERY(... ON EMPTY)", () => {
      testExprWc(`JSON_QUERY( '{}', 'a' TRUE ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' FALSE ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' NULL ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' UNKNOWN ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' ERROR ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY ARRAY ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' EMPTY OBJECT ON EMPTY)`);
      testExprWc(`JSON_QUERY( '{}', 'a' DEFAULT 123 ON EMPTY)`);
    });

    it("supports JSON_QUERY(... ON EMPTY .. ON ERROR)", () => {
      testExprWc(`JSON_QUERY( '{}', 'a' TRUE ON EMPTY FALSE ON ERROR)`);
    });

    it("supports multiple clauses", () => {
      testExprWc(
        `JSON_QUERY(JSONB '{}' FORMAT JSON, '$x' PASSING 1 as x RETURNING INT ERROR ON ERROR)`
      );
    });
  });
});
