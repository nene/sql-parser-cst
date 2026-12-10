import { dialect, parseExpr, testExprWc } from "../test_utils";

describe("position() function", () => {
  dialect(["postgresql", "plpgsql", "mysql", "mariadb"], () => {
    it("supports POSITION(text IN text)", () => {
      testExprWc(`POSITION('foo' IN 'foobar')`);
    });

    it("parses POSITION() as func_call with position_func_args", () => {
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
          "type": "func_call",
        }
      `);
    });
  });

  dialect(["sqlite", "bigquery"], () => {
    it("parses POSITION(text IN text) as plain func_call with IN-expression", () => {
      expect(parseExpr(`POSITION('foo' IN 'foobar')`)).toMatchInlineSnapshot(`
        {
          "args": {
            "expr": {
              "args": {
                "items": [
                  {
                    "left": {
                      "text": "'foo'",
                      "type": "string_literal",
                      "value": "foo",
                    },
                    "operator": {
                      "name": "IN",
                      "text": "IN",
                      "type": "keyword",
                    },
                    "right": {
                      "text": "'foobar'",
                      "type": "string_literal",
                      "value": "foobar",
                    },
                    "type": "binary_expr",
                  },
                ],
                "type": "list_expr",
              },
              "distinctKw": undefined,
              "having": undefined,
              "limit": undefined,
              "nullHandlingKw": undefined,
              "orderBy": undefined,
              "type": "func_args",
            },
            "type": "paren_expr",
          },
          "filter": undefined,
          "name": {
            "name": "POSITION",
            "text": "POSITION",
            "type": "identifier",
          },
          "over": undefined,
          "type": "func_call",
        }
      `);
    });
  });
});
