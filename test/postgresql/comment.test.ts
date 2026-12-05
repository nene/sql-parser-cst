import { dialect, notDialect, parse, testWc } from "../test_utils";

describe("COMMENT ON", () => {
  dialect(["postgresql", "plpgsql"], () => {
    [
      "ACCESS METHOD my_am",
      "CAST (INTEGER AS TEXT)",
      "CAST (INT AS CHARACTER VARYING)",
      "COLLATION my_collation",
      "COLUMN my_table.my_column",
      "CONSTRAINT my_constraint ON my_table",
      "CONSTRAINT my_constraint ON DOMAIN my_domain",
      "CONVERSION my_conversion",
      "DATABASE my_database",
      "DOMAIN my_domain",
      "EXTENSION my_extension",
      "EVENT TRIGGER my_event_trigger",
      "FOREIGN DATA WRAPPER my_fdw",
      "FOREIGN TABLE my_foreign_table",
      "INDEX my_index",
      "LARGE OBJECT 123",
      "LARGE OBJECT -25",
      "MATERIALIZED VIEW my_mat_view",
      "OPERATOR ^ (TEXT, TEXT)",
      "OPERATOR <=> (INT, foo.bar)",
      "OPERATOR my_schema.^ (INT, INT)",
      "OPERATOR CLASS my_opclass USING btree",
      "OPERATOR FAMILY my_opfamily USING btree",
      "POLICY my_policy ON my_table",
      "LANGUAGE my_language",
      "PROCEDURAL LANGUAGE my_language",
      "PUBLICATION my_publication",
      "ROLE my_role",
      "RULE my_rule ON my_table",
      "SCHEMA my_schema",
      "SEQUENCE my_sequence",
      "SERVER my_server",
      "STATISTICS my_statistics",
      "SUBSCRIPTION my_subscription",
      "TABLE my_table",
      "TABLESPACE my_tablespace",
      "TEXT SEARCH CONFIGURATION my_tscfg",
      "TEXT SEARCH DICTIONARY my_tsdict",
      "TEXT SEARCH PARSER my_tsparser",
      "TEXT SEARCH TEMPLATE my_tstemplate",
      "TRANSFORM FOR my_type LANGUAGE my_language",
      "TRIGGER my_trigger ON my_table",
      "TYPE my_type",
      "VIEW my_view",
    ].forEach((target) => {
      it(`supports COMMENT ON ${target}`, () => {
        testWc(`COMMENT ON ${target} IS 'This is a comment'`);
      });
    });

    ["FUNCTION", "PROCEDURE", "ROUTINE", "AGGREGATE"].forEach((target) => {
      it(`supports COMMENT ON ${target}`, () => {
        testWc(`COMMENT ON ${target} fibo IS 'This is a comment'`);
      });

      it(`supports COMMENT ON ${target} with parameters`, () => {
        testWc(`COMMENT ON ${target} schm.fobo (INT, x INT, INOUT y TEXT) IS 'This is a comment'`);
      });

      it(`supports COMMENT ON ${target} with empty parameters list`, () => {
        testWc(`COMMENT ON ${target} foo ( ) IS 'This is a comment'`);
      });
    });
  });

  notDialect(["postgresql", "plpgsql"], () => {
    it("does not support COMMENT ON", () => {
      expect(() => parse(`COMMENT ON TABLE my_table IS 'This is a comment'`)).toThrow();
    });
  });
});
