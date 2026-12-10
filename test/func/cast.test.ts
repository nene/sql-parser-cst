import { dialect, parseExpr, testExpr, testExprWc } from "../test_utils";

describe("type cast", () => {
  it("supports cast() function", () => {
    testExpr(`CAST(x AS INT)`);
    testExpr(`CAST(2 / 8 AS DECIMAL(3, 2))`);
    testExprWc(`CAST ( x AS INT )`);
  });

  dialect("bigquery", () => {
    it("supports SAFE_CAST", () => {
      testExpr(`SAFE_CAST(x AS INT)`);
    });

    it("supports CAST with FORMAT", () => {
      testExprWc(`CAST('86-11-08' AS DATE FORMAT 'YY-MM-DD')`);
      testExprWc(`CAST(1024 AS STRING FORMAT get_fmt(4))`);
    });

    it("supports CAST with FORMAT..AT TIME ZONE", () => {
      testExprWc(`CAST('12:11:08' AS TIME FORMAT 'HH:MI:SS' AT TIME ZONE 'Asia/Kolkata')`);
      testExprWc(`CAST(TIME '12:11:08' AS STRING FORMAT 'HH:MI:SS' AT TIME ZONE 'Asia/Kolkata')`);
    });
  });

  it("parses CAST() as plain func_call with cast_func_args", () => {
    expect(parseExpr(`CAST(10 AS INT)`)).toMatchInlineSnapshot(`
      {
        "args": {
          "expr": {
            "asKw": {
              "name": "AS",
              "text": "AS",
              "type": "keyword",
            },
            "dataType": {
              "name": {
                "name": "INT",
                "text": "INT",
                "type": "keyword",
              },
              "type": "data_type_name",
            },
            "expr": {
              "text": "10",
              "type": "number_literal",
              "value": 10,
            },
            "format": undefined,
            "type": "cast_func_args",
          },
          "type": "paren_expr",
        },
        "name": {
          "name": "CAST",
          "text": "CAST",
          "type": "identifier",
        },
        "type": "func_call",
      }
    `);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports :: cast operator", () => {
      testExprWc(`x :: INT`);
      testExprWc(`8 :: DECIMAL(3, 2)`);
    });

    it("supports repeated :: cast operator", () => {
      testExprWc(`x :: TEXT :: INT`);
      testExprWc(`x :: DECIMAL(3, 2) :: DATETIME :: DATE`);
      // One can of course always use parentheses to disambiguate:
      testExprWc(`((x :: TEXT) :: INT) :: DATE`);
    });

    it("supports quoted identifier as :: cast operator parameter", () => {
      testExprWc(`x :: "foo"`);
    });

    it("supports custom data type name without quotes as :: cast operator parameter", () => {
      testExprWc(`x :: foobar`);
    });

    it("supports function call syntax for type casts", () => {
      testExpr(`float8('12.33')`);
      testExpr(`text(12.5)`);
      testExpr(`"time"(12.5)`);
    });

    it("parses typename(..) type casts as function calls", () => {
      expect(parseExpr(`float8(10)`).type).toBe("func_call");
    });
  });
});
