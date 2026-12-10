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
  | CastFuncCall
  | CastFuncArgs
  | CastFormat
  | CastFormatTimezone
  | RaiseFuncCall
  | RaiseFuncArgs
  | ExtractFuncCall
  | ExtractFuncArgs
  | WeekUnit
  | TrimFuncCall
  | TrimFuncArgs
  | SubstringFuncCall
  | SubstringFuncArgs
  | SubstringFuncFromArg
  | SubstringFuncForArg
  | SubstringFuncSimilarArg
  | SubstringFuncEscapeArg
  | PositionFuncCall
  | PositionFuncArgs
  | OverlayFuncCall
  | OverlayFuncArgs
  | OverlayFuncForArg;

export type AnyFuncCall =
  | FuncCall
  | CastFuncCall
  | RaiseFuncCall
  | ExtractFuncCall
  | TrimFuncCall
  | SubstringFuncCall
  | PositionFuncCall
  | OverlayFuncCall;

export interface FuncCall extends BaseNode {
  type: "func_call";
  name: Identifier | MemberExpr;
  args?: ParenExpr<FuncArgs>;
  filter?: FilterArg;
  over?: OverArg;
}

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
export interface CastFuncCall extends BaseNode {
  type: "cast_func_call";
  name: Identifier;
  args: ParenExpr<CastFuncArgs>;
}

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
export interface RaiseFuncCall extends BaseNode {
  type: "raise_func_call";
  name: Identifier;
  args: ParenExpr<RaiseFuncArgs>;
}

export interface RaiseFuncArgs extends BaseNode {
  type: "raise_func_args";
  typeKw: Keyword<"IGNORE" | "ROLLBACK" | "ABORT" | "FAIL">;
  expr?: Expr;
}

export interface ExtractFuncCall extends BaseNode {
  type: "extract_func_call";
  name: Identifier;
  args: ParenExpr<ExtractFuncArgs>;
}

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
export interface TrimFuncCall extends BaseNode {
  type: "trim_func_call";
  name: Identifier;
  args: ParenExpr<TrimFuncArgs>;
}

export interface TrimFuncArgs extends BaseNode {
  type: "trim_func_args";
  modifierKw?: Keyword<"LEADING" | "TRAILING" | "BOTH">;
  arg1?: Expr;
  fromKw?: Keyword<"FROM">;
  args: ListExpr<Expr>;
}

// PostgreSQL & MySQL
export interface SubstringFuncCall extends BaseNode {
  type: "substring_func_call";
  name: Identifier;
  args: ParenExpr<SubstringFuncArgs>;
}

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
export interface PositionFuncCall extends BaseNode {
  type: "position_func_call";
  name: Identifier;
  args: ParenExpr<PositionFuncArgs>;
}

export interface PositionFuncArgs extends BaseNode {
  type: "position_func_args";
  substring: Expr;
  inKw: Keyword<"IN">;
  string: Expr;
}

// PostgreSQL
export interface OverlayFuncCall extends BaseNode {
  type: "overlay_func_call";
  name: Identifier;
  args: ParenExpr<OverlayFuncArgs>;
}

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
