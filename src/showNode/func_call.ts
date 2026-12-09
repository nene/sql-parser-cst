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
  cast_func_call: (node) => show([node.castKw, node.args]),
  cast_func_args: (node) =>
    show([node.expr, node.asKw, node.dataType, node.format]),
  cast_format: (node) => show([node.formatKw, node.string, node.timezone]),
  cast_format_timezone: (node) => show([node.atTimeZoneKw, node.timezone]),

  // raise()
  raise_func_call: (node) => show([node.raiseKw, node.args]),
  raise_func_call_type: (node) => show(node.typeKw),

  // extract()
  extract_func_call: (node) => show([node.extractKw, node.args]),
  extract_func_args: (node) => show([node.unit, node.fromKw, node.expr]),
  week_func_call: (node) => show([node.weekKw, node.args]),

  // trim()
  trim_func_call: (node) => show([node.trimKw, node.args]),
  trim_func_args: (node) =>
    show([node.modifierKw, node.arg1, node.fromKw, node.args]),
};
