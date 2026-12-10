import { dialect, parseExpr, testExpr, testExprWc } from "../test_utils";

describe("extract()", () => {
  dialect(["mysql", "mariadb", "bigquery", "postgresql", "plpgsql"], () => {
    it("supports extract() expression", () => {
      testExprWc(`EXTRACT ( DAY FROM col1 )`);
    });

    function testExtractUnits(units: string[]) {
      units.forEach((unit) => {
        it(`supports extracting ${unit}`, () => {
          testExpr(`extract(${unit} from my_col)`);
        });
      });
    }

    dialect("bigquery", () => {
      testExtractUnits([
        "MICROSECOND",
        "MILLISECOND",
        "SECOND",
        "MINUTE",
        "HOUR",
        "DAYOFWEEK",
        "DAY",
        "DAYOFYEAR",
        "WEEK",
        "ISOWEEK",
        "MONTH",
        "QUARTER",
        "YEAR",
        "ISOYEAR",
        "DATE",
        "TIME",
      ]);

      it("supports extracting WEEK with weekday parameter", () => {
        testExpr(`extract(WEEK(MONDAY) from my_col)`);
        testExpr(`extract(WEEK(TUESDAY) from my_col)`);
        testExpr(`extract(WEEK(WEDNESDAY) from my_col)`);
        testExpr(`extract(WEEK(THURSDAY) from my_col)`);
        testExpr(`extract(WEEK(FRIDAY) from my_col)`);
        testExpr(`extract(WEEK(SATURDAY) from my_col)`);
        testExprWc(`extract(WEEK ( SUNDAY ) from my_col)`);
      });
    });

    dialect(["mysql", "mariadb"], () => {
      testExtractUnits([
        "MICROSECOND",
        "SECOND",
        "MINUTE",
        "HOUR",
        "DAY",
        "WEEK",
        "MONTH",
        "QUARTER",
        "YEAR",
        "SECOND_MICROSECOND",
        "MINUTE_MICROSECOND",
        "MINUTE_SECOND",
        "HOUR_MICROSECOND",
        "HOUR_SECOND",
        "HOUR_MINUTE",
        "DAY_MICROSECOND",
        "DAY_SECOND",
        "DAY_MINUTE",
        "DAY_HOUR",
        "YEAR_MONTH",
      ]);
    });

    it("parses as func_call with extract_func_args", () => {
      expect(parseExpr(`EXTRACT(SECOND FROM col1)`)).toMatchInlineSnapshot(`
        {
          "args": {
            "expr": {
              "expr": {
                "name": "col1",
                "text": "col1",
                "type": "identifier",
              },
              "fromKw": {
                "name": "FROM",
                "text": "FROM",
                "type": "keyword",
              },
              "type": "extract_func_args",
              "unit": {
                "type": "interval_unit",
                "unitKw": {
                  "name": "SECOND",
                  "text": "SECOND",
                  "type": "keyword",
                },
              },
            },
            "type": "paren_expr",
          },
          "name": {
            "name": "EXTRACT",
            "text": "EXTRACT",
            "type": "identifier",
          },
          "type": "func_call",
        }
      `);
    });

    dialect(["postgresql", "plpgsql"], () => {
      testExtractUnits([
        "CENTURY",
        "DAY",
        "DECADE",
        "DOW",
        "DOY",
        "EPOCH",
        "HOUR",
        "ISODOW",
        "ISOYEAR",
        "JULIAN",
        "MICROSECONDS",
        "MILLENNIUM",
        "MILLISECONDS",
        "MINUTE",
        "MONTH",
        "QUARTER",
        "SECOND",
        "TIMEZONE",
        "TIMEZONE_HOUR",
        "TIMEZONE_MINUTE",
        "WEEK",
        "YEAR",
      ]);

      it("supports string as extract unit", () => {
        testExprWc(`EXTRACT('week' FROM col1)`);
      });
    });
  });

  dialect("sqlite", () => {
    it("does not support extract expression", () => {
      expect(() => parseExpr("EXTRACT(DAY FROM col)")).toThrow();
    });
  });
});
