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
  cast_func_args: (node) =>
    show([node.expr, node.asKw, node.dataType, node.format]),
  cast_format: (node) => show([node.formatKw, node.string, node.timezone]),
  cast_format_timezone: (node) => show([node.atTimeZoneKw, node.timezone]),

  // raise()
  raise_func_args: (node) =>
    show([node.typeKw, node.expr ? [",", node.expr] : []]),

  // extract()
  extract_func_args: (node) => show([node.unit, node.fromKw, node.expr]),
  week_unit: (node) => show([node.weekKw, node.args]),

  // trim()
  trim_func_args: (node) =>
    show([node.modifierKw, node.arg1, node.fromKw, node.args]),

  // substring()
  substring_func_args: (node) => show([node.arg, node.clauses]),
  substring_func_from_arg: (node) => show([node.fromKw, node.from]),
  substring_func_for_arg: (node) => show([node.forKw, node.for]),
  substring_func_similar_arg: (node) => show([node.similarKw, node.similar]),
  substring_func_escape_arg: (node) => show([node.escapeKw, node.escape]),

  // position()
  position_func_args: (node) => show([node.substring, node.inKw, node.string]),

  // overlay()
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

  // json()
  json_func_args: (node) => show([node.arg, node.clauses]),
  // json_object()
  json_object_func_args: (node) => show([node.items, node.clauses]),
  // json_array()
  json_array_func_args: (node) => show([node.items, node.clauses]),
  // json_serialize()
  json_serialize_func_args: (node) => show([node.arg, node.clauses]),
  // json_exists()
  json_exists_func_args: (node) => show([node.args, node.clauses]),
  // json_value()
  json_value_func_args: (node) => show([node.args, node.clauses]),
  // json_query()
  json_query_func_args: (node) => show([node.args, node.clauses]),
  // json_table()
  json_table_func_args: (node) =>
    show([
      node.args,
      node.passing,
      node.columnsKw,
      node.columns,
      node.behavior,
    ]),

  json_key_value_pair: (node) => show([node.key, node.operator, node.value]),
  json_value_expr: (node) => show([node.value, node.format]),
  json_format_clause: (node) =>
    show([node.formatJsonKw, node.encodingKw, node.encoding]),
  json_null_clause: (node) => show([node.nullOrAbsentKw, node.onNullKw]),
  json_returning_clause: (node) =>
    show([node.returningKw, node.dataType, node.format]),
  json_key_uniqueness_clause: (node) =>
    show([node.withKw, node.uniqueKw, node.keysKw]),
  json_passing_clause: (node) => show([node.passingKw, node.args]),
  json_behavior_clause: (node) =>
    show([node.behavior, node.onKw, node.errorOrEmptyKw]),
  json_default_behavior: (node) => show([node.defaultKw, node.expr]),
  json_standard_behavior: (node) => show([node.typeKw]),
  json_quotes_clause: (node) => show([node.keepOrOmitKw, node.quotesKw]),
  json_wrapper_clause: (node) =>
    show([
      node.withOrWithoutKw,
      node.conditionalOrUnconditionalKw,
      node.wrapperKw,
    ]),
  json_table_column_definition: (node) => show([node.name, node.dataType]),
};
