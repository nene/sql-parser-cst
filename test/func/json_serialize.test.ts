import { dialect, testExprWc } from "../test_utils";

describe("json_serialize() function", () => {
  it("supports JSON_SERIALIZE() as plain func_call", () => {
    testExprWc(`JSON_SERIALIZE(42)`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports JSON_SERIALIZE(... FORMAT JSON)", () => {
      testExprWc(`JSON_SERIALIZE( 25 FORMAT JSON )`);
      testExprWc(`JSON_SERIALIZE( 25 FORMAT JSON ENCODING utf8 )`);
    });

    it("supports JSON_SERIALIZE(... RETURNING )", () => {
      testExprWc(`JSON_SERIALIZE( 25 RETURNING INT)`);
      testExprWc(`JSON_SERIALIZE( 25 RETURNING TEXT FORMAT JSON)`);
      testExprWc(`JSON_SERIALIZE( 15 RETURNING TEXT FORMAT JSON ENCODING utf16)`);
    });

    it("supports multiple clauses", () => {
      testExprWc(`JSON_SERIALIZE(1 + 2 FORMAT JSON RETURNING INT)`);
    });
  });
});
