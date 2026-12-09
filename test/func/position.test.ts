import { dialect, parseExpr, testExprWc } from "../test_utils";

describe("position() function", () => {
  dialect(["postgresql", "plpgsql", "mysql", "mariadb"], () => {
    it("supports POSITION(text IN text)", () => {
      testExprWc(`POSITION('foo' IN 'foobar')`);
    });

    it("parses POSITION() as special function", () => {
      expect(parseExpr(`POSITION('foo' IN 'foobar')`)).toMatchInlineSnapshot(`
        {
          "args": {
            "expr": {
              "inKw": {
                "name": "IN",
                "text": "IN",
                "type": "keyword",
              },
              "string": {
                "text": "'foobar'",
                "type": "string_literal",
                "value": "foobar",
              },
              "substring": {
                "text": "'foo'",
                "type": "string_literal",
                "value": "foo",
              },
              "type": "position_func_args",
            },
            "type": "paren_expr",
          },
          "name": {
            "name": "POSITION",
            "text": "POSITION",
            "type": "identifier",
          },
          "type": "position_func_call",
        }
      `);
    });
  });

  dialect(["sqlite", "bigquery"], () => {
    it("parses POSITION(text IN text) as plain func_call", () => {
      expect(parseExpr(`POSITION('foo' IN 'foobar')`).type).toBe("func_call");
    });
  });
});
