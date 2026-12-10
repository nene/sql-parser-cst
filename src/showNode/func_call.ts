import { show } from "../show";
import { FullTransformMap } from "../cstTransformer";
import { AllFuncCallNodes } from "../cst/FuncCall";

export const funcCallMap: FullTransformMap<string, AllFuncCallNodes> = {
  func_call: (node) => show([node.name, node.args, node.filter, node.over]),
  func_args: (node) =>
    show([
      node.distinctKw,
      node.args,
      node.nullHandlingKw,
      node.orderBy,
      node.limit,
      node.having,
    ]),
  named_arg: (node) => show([node.name, node.operator, node.value]),
  filter_arg: (node) => show([node.filterKw, node.where]),
  over_arg: (node) => show([node.overKw, node.window]),
  having_arg: (node) => show([node.havingKw, node.minMaxKw, node.expr]),

  // cast()
  cast_func_call: (node) => show([node.name, node.args]),
  cast_func_args: (node) =>
    show([node.expr, node.asKw, node.dataType, node.format]),
  cast_format: (node) => show([node.formatKw, node.string, node.timezone]),
  cast_format_timezone: (node) => show([node.atTimeZoneKw, node.timezone]),

  // raise()
  raise_func_call: (node) => show([node.name, node.args]),
  raise_func_args: (node) =>
    show([node.typeKw, node.expr ? [",", node.expr] : []]),

  // extract()
  extract_func_call: (node) => show([node.name, node.args]),
  extract_func_args: (node) => show([node.unit, node.fromKw, node.expr]),
  week_unit: (node) => show([node.weekKw, node.args]),

  // trim()
  trim_func_call: (node) => show([node.name, node.args]),
  trim_func_args: (node) =>
    show([node.modifierKw, node.arg1, node.fromKw, node.args]),

  // substring()
  substring_func_call: (node) => show([node.name, node.args]),
  substring_func_args: (node) => show([node.arg, node.clauses]),
  substring_func_from_arg: (node) => show([node.fromKw, node.from]),
  substring_func_for_arg: (node) => show([node.forKw, node.for]),
  substring_func_similar_arg: (node) => show([node.similarKw, node.similar]),
  substring_func_escape_arg: (node) => show([node.escapeKw, node.escape]),

  // position()
  position_func_call: (node) => show([node.name, node.args]),
  position_func_args: (node) => show([node.substring, node.inKw, node.string]),

  // overlay()
  overlay_func_call: (node) => show([node.name, node.args]),
  overlay_func_args: (node) =>
    show([
      node.string,
      node.placingKw,
      node.placing,
      node.fromKw,
      node.from,
      node.for,
    ]),
  overlay_func_for_arg: (node) => show([node.forKw, node.for]),
};
