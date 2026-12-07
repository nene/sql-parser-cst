import { show } from "../show";
import { Literal } from "../cst/Node";
import { FullTransformMap } from "../cstTransformer";

export const literalMap: FullTransformMap<string, Literal> = {
  // special literals
  datetime_literal: (node) => show([node.datetimeKw, node.string]),
  date_literal: (node) => show([node.dateKw, node.string]),
  time_literal: (node) => show([node.timeKw, node.string]),
  timestamp_literal: (node) => show([node.timestampKw, node.string]),
  json_literal: (node) => show([node.jsonKw, node.string]),
  jsonb_literal: (node) => show([node.jsonbKw, node.string]),
  numeric_literal: (node) => show([node.numericKw, node.string]),
  bignumeric_literal: (node) => show([node.bignumericKw, node.string]),
  interval_literal: (node) =>
    show([node.intervalKw, node.precision, node.value, node.unit]),

  // Basic literals
  string_literal: (node) => node.text,
  number_literal: (node) => node.text,
  blob_literal: (node) => node.text,
  boolean_literal: (node) => show(node.valueKw),
  null_literal: (node) => show(node.nullKw),
};
