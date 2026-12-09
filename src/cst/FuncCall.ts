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
  | RaiseFuncCallType
  | ExtractFuncCall
  | ExtractFuncArgs
  | WeekFuncCall
  | TrimFuncCall
  | TrimFuncArgs;

export type AnyFuncCall =
  | FuncCall
  | CastFuncCall
  | RaiseFuncCall
  | ExtractFuncCall
  | TrimFuncCall;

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
  castKw: Keyword<"CAST" | "SAFE_CAST">;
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

export interface RaiseFuncCall extends BaseNode {
  type: "raise_func_call";
  raiseKw: Keyword<"RAISE">;
  args: ParenExpr<ListExpr<RaiseFuncCallType | StringLiteral>>;
}

export interface RaiseFuncCallType extends BaseNode {
  type: "raise_func_call_type";
  typeKw: Keyword<"IGNORE" | "ROLLBACK" | "ABORT" | "FAIL">;
}

export interface ExtractFuncCall extends BaseNode {
  type: "extract_func_call";
  extractKw: Keyword<"EXTRACT">;
  args: ParenExpr<ExtractFuncArgs>;
}

export interface ExtractFuncArgs extends BaseNode {
  type: "extract_func_args";
  unit: IntervalUnit | WeekFuncCall | StringLiteral;
  fromKw: Keyword<"FROM">;
  expr: Expr;
}

// BigQuery only:
// A special function-call-like expression that's only usable within EXTRACT() function.
export interface WeekFuncCall extends BaseNode {
  type: "week_func_call";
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

export interface TrimFuncCall extends BaseNode {
  type: "trim_func_call";
  trimKw: Keyword<"TRIM">;
  args: ParenExpr<TrimFuncArgs>;
}

export interface TrimFuncArgs extends BaseNode {
  type: "trim_func_args";
  modifierKw?: Keyword<"LEADING" | "TRAILING" | "BOTH">;
  arg1?: Expr;
  fromKw?: Keyword<"FROM">;
  args: ListExpr<Expr>;
}
