import { Alias } from "./Alias";
import { BaseNode, Keyword, AllColumns } from "./Base";
import { DataType, IntervalUnit } from "./DataType";
import { Identifier, MemberExpr, ParenExpr, ListExpr, Expr } from "./Expr";
import { StringLiteral } from "./Literal";
import {
  SubSelect,
  OrderByClause,
  LimitClause,
  WhereClause,
  WindowDefinition,
} from "./Select";

export type AllFuncCallNodes =
  | FuncCall
  | FuncArgs
  | FilterArg
  | OverArg
  | NamedArg
  | HavingArg
  | CastFuncArgs
  | CastFormat
  | CastFormatTimezone
  | RaiseFuncArgs
  | ExtractFuncArgs
  | WeekUnit
  | TrimFuncArgs
  | SubstringFuncArgs
  | SubstringFuncFromArg
  | SubstringFuncForArg
  | SubstringFuncSimilarArg
  | SubstringFuncEscapeArg
  | PositionFuncArgs
  | OverlayFuncArgs
  | OverlayFuncForArg
  | JsonFuncArgs
  | JsonObjectFuncArgs
  | JsonArrayFuncArgs
  | JsonSerializeFuncArgs
  | JsonExistsFuncArgs
  | JsonValueFuncArgs
  | JsonQueryFuncArgs
  | JsonTableFuncArgs
  | JsonKeyValuePair
  | JsonValueExpr
  | JsonFormatClause
  | JsonNullClause
  | JsonReturningClause
  | JsonKeyUniquenessClause
  | JsonPassingClause
  | JsonBehaviorClause
  | JsonDefaultBehavior
  | JsonStandardBehavior
  | JsonQuotesClause
  | JsonWrapperClause
  | JsonTableColumnDefinition;

export interface FuncCall extends BaseNode {
  type: "func_call";
  name: Identifier | MemberExpr;
  args?: ParenExpr<FuncArgs | SpecialFuncArgs>;
  filter?: FilterArg;
  over?: OverArg;
}

type SpecialFuncArgs =
  | CastFuncArgs
  | RaiseFuncArgs
  | ExtractFuncArgs
  | TrimFuncArgs
  | SubstringFuncArgs
  | PositionFuncArgs
  | OverlayFuncArgs
  | JsonFuncArgs
  | JsonObjectFuncArgs
  | JsonArrayFuncArgs
  | JsonSerializeFuncArgs
  | JsonExistsFuncArgs
  | JsonValueFuncArgs
  | JsonQueryFuncArgs
  | JsonTableFuncArgs;

export interface FuncArgs extends BaseNode {
  type: "func_args";
  distinctKw?: Keyword<"DISTINCT">;
  args: ListExpr<Expr | AllColumns | SubSelect | NamedArg>;
  nullHandlingKw?: [Keyword<"IGNORE" | "RESPECT">, Keyword<"NULLS">]; // BigQuery
  orderBy?: OrderByClause; // BigQuery
  limit?: LimitClause; // BigQuery
  having?: HavingArg; // BigQuery
}

export interface FilterArg extends BaseNode {
  type: "filter_arg";
  filterKw: Keyword<"FILTER">;
  where: ParenExpr<WhereClause>;
}

export interface OverArg extends BaseNode {
  type: "over_arg";
  overKw: Keyword<"OVER">;
  window: ParenExpr<WindowDefinition> | Identifier;
}

// BigQuery, PostgreSQL
export interface NamedArg extends BaseNode {
  type: "named_arg";
  name: Identifier;
  operator: "=>" | ":="; // The := operator is only used in PostgreSQL
  value: Expr;
}

// BigQuery
export interface HavingArg extends BaseNode {
  type: "having_arg";
  havingKw: Keyword<"HAVING">;
  minMaxKw: Keyword<"MIN" | "MAX">;
  expr: Expr;
}

// Standard SQL CAST(foo AS TYPE)
export interface CastFuncArgs extends BaseNode {
  type: "cast_func_args";
  expr: Expr;
  asKw: Keyword<"AS">;
  dataType: DataType;
  format?: CastFormat;
}

export interface CastFormat extends BaseNode {
  type: "cast_format";
  formatKw: Keyword<"FORMAT">;
  string: Expr;
  timezone?: CastFormatTimezone;
}

export interface CastFormatTimezone extends BaseNode {
  type: "cast_format_timezone";
  atTimeZoneKw: [Keyword<"AT">, Keyword<"TIME">, Keyword<"ZONE">];
  timezone: StringLiteral;
}

// SQLite only: RAISE(IGNORE, 'Message')
export interface RaiseFuncArgs extends BaseNode {
  type: "raise_func_args";
  typeKw: Keyword<"IGNORE" | "ROLLBACK" | "ABORT" | "FAIL">;
  expr?: Expr;
}

// Standard SQL: EXTRACT(DAY FROM expr)
export interface ExtractFuncArgs extends BaseNode {
  type: "extract_func_args";
  unit: IntervalUnit | WeekUnit | StringLiteral;
  fromKw: Keyword<"FROM">;
  expr: Expr;
}

// BigQuery only:
// A special function-call-like expression that's only usable within EXTRACT() function.
export interface WeekUnit extends BaseNode {
  type: "week_unit";
  weekKw: Keyword<"WEEK">;
  args: ParenExpr<
    Keyword<
      | "SUNDAY"
      | "MONDAY"
      | "TUESDAY"
      | "WEDNESDAY"
      | "THURSDAY"
      | "FRIDAY"
      | "SATURDAY"
    >
  >;
}

// PostgreSQL & MySQL
export interface TrimFuncArgs extends BaseNode {
  type: "trim_func_args";
  modifierKw?: Keyword<"LEADING" | "TRAILING" | "BOTH">;
  arg1?: Expr;
  fromKw?: Keyword<"FROM">;
  args: ListExpr<Expr>;
}

// PostgreSQL & MySQL
export interface SubstringFuncArgs extends BaseNode {
  type: "substring_func_args";
  arg: Expr;
  clauses: (
    | SubstringFuncFromArg
    | SubstringFuncForArg
    | SubstringFuncSimilarArg
    | SubstringFuncEscapeArg
  )[];
}

export interface SubstringFuncFromArg extends BaseNode {
  type: "substring_func_from_arg";
  fromKw: Keyword<"FROM">;
  from: Expr;
}

export interface SubstringFuncForArg extends BaseNode {
  type: "substring_func_for_arg";
  forKw: Keyword<"FOR">;
  for: Expr;
}

export interface SubstringFuncSimilarArg extends BaseNode {
  type: "substring_func_similar_arg";
  similarKw: Keyword<"SIMILAR">;
  similar: Expr;
}

export interface SubstringFuncEscapeArg extends BaseNode {
  type: "substring_func_escape_arg";
  escapeKw: Keyword<"ESCAPE">;
  escape: Expr;
}

// PostgreSQL & MySQL
export interface PositionFuncArgs extends BaseNode {
  type: "position_func_args";
  substring: Expr;
  inKw: Keyword<"IN">;
  string: Expr;
}

// PostgreSQL
export interface OverlayFuncArgs extends BaseNode {
  type: "overlay_func_args";
  string: Expr;
  placingKw: Keyword<"PLACING">;
  placing: Expr;
  fromKw: Keyword<"FROM">;
  from: Expr;
  for?: OverlayFuncForArg;
}

export interface OverlayFuncForArg extends BaseNode {
  type: "overlay_func_for_arg";
  forKw: Keyword<"FOR">;
  for: Expr;
}

// PostgreSQL
export interface JsonFuncArgs extends BaseNode {
  type: "json_func_args";
  arg: JsonValueExpr;
  clauses: JsonKeyUniquenessClause[];
}

// PostgreSQL
export interface JsonObjectFuncArgs extends BaseNode {
  type: "json_object_func_args";
  items: ListExpr<JsonKeyValuePair>;
  clauses: (JsonNullClause | JsonReturningClause | JsonKeyUniquenessClause)[];
}

// PostgreSQL
export interface JsonArrayFuncArgs extends BaseNode {
  type: "json_array_func_args";
  items: ListExpr<JsonValueExpr> | ListExpr<SubSelect>;
  clauses: (JsonNullClause | JsonReturningClause)[];
}

// PostgreSQL
export interface JsonSerializeFuncArgs extends BaseNode {
  type: "json_serialize_func_args";
  arg: JsonValueExpr;
  clauses: JsonReturningClause[];
}

// PostgreSQL
export interface JsonExistsFuncArgs extends BaseNode {
  type: "json_exists_func_args";
  args: ListExpr<JsonValueExpr | Expr>;
  clauses: (JsonPassingClause | JsonBehaviorClause)[];
}

// PostgreSQL
export interface JsonValueFuncArgs extends BaseNode {
  type: "json_value_func_args";
  args: ListExpr<JsonValueExpr | Expr>;
  clauses: (JsonPassingClause | JsonReturningClause | JsonBehaviorClause)[];
}

// PostgreSQL
export interface JsonQueryFuncArgs extends BaseNode {
  type: "json_query_func_args";
  args: ListExpr<JsonValueExpr | Expr>;
  clauses: (
    | JsonPassingClause
    | JsonReturningClause
    | JsonBehaviorClause
    | JsonQuotesClause
    | JsonWrapperClause
  )[];
}

// PostgreSQL
export interface JsonTableFuncArgs extends BaseNode {
  type: "json_table_func_args";
  args: ListExpr<JsonValueExpr | Expr>;
  passing?: JsonPassingClause;
  columnsKw: Keyword<"COLUMNS">;
  columns: ParenExpr<ListExpr<JsonTableColumnDefinition>>;
  behavior?: JsonBehaviorClause;
}

export interface JsonKeyValuePair extends BaseNode {
  type: "json_key_value_pair";
  key: Expr;
  operator: ":" | Keyword<"VALUE">;
  value: JsonValueExpr;
}

export interface JsonValueExpr extends BaseNode {
  type: "json_value_expr";
  value: Expr;
  format?: JsonFormatClause;
}

export interface JsonFormatClause extends BaseNode {
  type: "json_format_clause";
  formatJsonKw: [Keyword<"FORMAT">, Keyword<"JSON">];
  encodingKw?: Keyword<"ENCODING">;
  encoding?: Identifier;
}

export interface JsonNullClause extends BaseNode {
  type: "json_null_clause";
  nullOrAbsentKw: Keyword<"NULL" | "ABSENT">;
  onNullKw: [Keyword<"ON">, Keyword<"NULL">];
}

export interface JsonReturningClause extends BaseNode {
  type: "json_returning_clause";
  returningKw: Keyword<"RETURNING">;
  dataType: DataType;
  format?: JsonFormatClause;
}

export interface JsonKeyUniquenessClause extends BaseNode {
  type: "json_key_uniqueness_clause";
  withKw: Keyword<"WITH" | "WITHOUT">;
  uniqueKw: Keyword<"UNIQUE">;
  keysKw?: Keyword<"KEYS">;
}

export interface JsonPassingClause extends BaseNode {
  type: "json_passing_clause";
  passingKw: Keyword<"PASSING">;
  args: ListExpr<Alias<JsonValueExpr>>;
}

export interface JsonBehaviorClause extends BaseNode {
  type: "json_behavior_clause";
  behavior: JsonBehavior;
  onKw: Keyword<"ON">;
  errorOrEmptyKw: Keyword<"ERROR" | "EMPTY">;
}

type JsonBehavior = JsonDefaultBehavior | JsonStandardBehavior;

export interface JsonDefaultBehavior extends BaseNode {
  type: "json_default_behavior";
  defaultKw: Keyword<"DEFAULT">;
  expr: Expr;
}

export interface JsonStandardBehavior extends BaseNode {
  type: "json_standard_behavior";
  typeKw:
    | Keyword<"ERROR" | "NULL" | "TRUE" | "FALSE" | "UNKNOWN" | "EMPTY">
    | [Keyword<"EMPTY">, Keyword<"ARRAY" | "OBJECT">];
}

export interface JsonQuotesClause extends BaseNode {
  type: "json_quotes_clause";
  keepOrOmitKw: Keyword<"KEEP" | "OMIT">;
  quotesKw:
    | Keyword<"QUOTES">
    | [Keyword<"QUOTES">, Keyword<"ON">, Keyword<"SCALAR">, Keyword<"STRING">];
}

export interface JsonWrapperClause extends BaseNode {
  type: "json_wrapper_clause";
  withOrWithoutKw: Keyword<"WITH" | "WITHOUT">;
  conditionalOrUnconditionalKw?: Keyword<"CONDITIONAL" | "UNCONDITIONAL">;
  wrapperKw: Keyword<"WRAPPER"> | [Keyword<"ARRAY">, Keyword<"WRAPPER">];
}

export interface JsonTableColumnDefinition extends BaseNode {
  type: "json_table_column_definition";
  name: Identifier;
  dataType: DataType;
}
