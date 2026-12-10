import { dialect, testExprWc } from "../test_utils";

describe("overlay() function", () => {
  it("supports OVERLAY() as plain func_call", () => {
    testExprWc(`OVERLAY('Txxxxas', 'hom', 2, 4)`);
  });

  dialect(["postgresql", "plpgsql"], () => {
    it("supports OVERLAY(... PLACING ... FROM ... FOR ...)", () => {
      testExprWc(`OVERLAY('Txxxxas' PLACING 'hom' FROM 2 FOR 4)`);
    });

    it("supports OVERLAY(... PLACING ... FROM ...)", () => {
      testExprWc(`OVERLAY('Txxxxas' PLACING 'hom' FROM 2)`);
    });
  });
});
