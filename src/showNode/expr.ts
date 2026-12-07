import { show } from "../show";
import { AllExprNodes } from "../cst/Node";
import { FullTransformMap } from "../cstTransformer";

export const exprMap: FullTransformMap<string, AllExprNodes> = {
  list_expr: (node) => show(node.items, ","),
  paren_expr: (node) => "(" + show(node.expr) + ")",
  binary_expr: (node) => show([node.left, node.operator, node.right]),
  prefix_op_expr: (node) => show([node.operator, node.expr]),
  postfix_op_expr: (node) => show([node.expr, node.operator]),
  cast_operator_expr: (node) => show([node.left, node.operator, node.right]),
  row_constructor: (node) => show([node.rowKw, node.row]),
  array_constructor: (node) => show([node.arrayKw, node.expr]),
  between_expr: (node) =>
    show([node.left, node.betweenKw, node.begin, node.andKw, node.end]),
  case_expr: (node) => show([node.caseKw, node.expr, node.clauses, node.endKw]),
  case_when: (node) =>
    show([node.whenKw, node.condition, node.thenKw, node.result]),
  case_else: (node) => show([node.elseKw, node.result]),
  typed_expr: (node) => show([node.dataType, node.expr]),
  array_literal_expr: (node) => show([node.arrayKw, node.expr]),
  array_expr: (node) => show(["[", node.expr, "]"]),
  struct_expr: (node) => show(node.expr),
  quantifier_expr: (node) => show([node.quantifierKw, node.expr]),
  full_text_match_expr: (node) =>
    show([node.matchKw, node.columns, node.againstKw, node.args]),
  full_text_match_args: (node) => show([node.expr, node.modifier]),

  // Tables & columns
  member_expr: (node) =>
    show(
      [node.object, node.property],
      node.property.type === "array_subscript" ? "" : "."
    ),
  bigquery_quoted_member_expr: (node) => show(["`", node.expr, "`"]),
  array_subscript: (node) => show(["[", node.expr, "]"]),
  array_subscript_specifier: (node) => show([node.specifierKw, node.args]),
  array_slice_specifier: (node) => show([node.from, ":", node.to]),

  // special MySQL strings
  string_with_charset: (node) => "_" + node.charset + show(node.string),

  // Basic language elements
  identifier: (node) => node.text,
  variable: (node) => node.text,
  parameter: (node) => node.text,
};
