import { dialect, testExprWc } from "../test_utils";

// The arguments of this function are subset of JSON_QUERY()
describe("json_exists() function", () => {
  it("supports JSON_EXISTS() as plain func_call", () => {
    testExprWc(`JSON_EXISTS('{"a": 1}', 'a')`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_EXISTS(... FORMAT JSON)", () => {
      testExprWc(`JSON_EXISTS('{}' FORMAT JSON, 'blah')`);
      testExprWc(`JSON_EXISTS('{}' FORMAT JSON ENCODING utf8, 'blah')`);
    });

    it("supports JSON_EXISTS(... PASSING)", () => {
      testExprWc(`JSON_EXISTS( '{}', '$x' PASSING 2 AS x)`);
      testExprWc(`JSON_EXISTS( '{}', '$x,$y' PASSING 1 AS x, 2 + 3 AS y)`);
    });

    it("supports JSON_EXISTS(... ON ERROR)", () => {
      testExprWc(`JSON_EXISTS( '{}', 'a' TRUE ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' FALSE ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' NULL ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' UNKNOWN ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' ERROR ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' EMPTY ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' EMPTY ARRAY ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' EMPTY OBJECT ON ERROR)`);
      testExprWc(`JSON_EXISTS( '{}', 'a' DEFAULT 123 ON ERROR)`);
    });

    it("supports multiple clauses", () => {
      testExprWc(`JSON_EXISTS(JSONB '{}' FORMAT JSON, '$x' PASSING 1 as x ERROR ON ERROR)`);
    });
  });
});
