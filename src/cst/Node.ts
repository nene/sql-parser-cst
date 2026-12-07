export * from "./Alias";
export * from "./AlterAction";
export * from "./AlterTable";
export * from "./Analyze";
export * from "./Base";
export * from "./dialects/Bigquery";
export * from "./Cast";
export * from "./Comment";
export * from "./Constraint";
export * from "./CreateTable";
export * from "./DataType";
export * from "./Dcl";
export * from "./Delete";
export * from "./Do";
export * from "./Domain";
export * from "./DropTable";
export * from "./Explain";
export * from "./Expr";
export * from "./Extension";
export * from "./FuncCall";
export * from "./Function";
export * from "./Index";
export * from "./Insert";
export * from "./Literal";
export * from "./Merge";
export * from "./dialects/Mysql";
export * from "./dialects/Postgresql";
export * from "./OtherClauses";
export * from "./Parameter";
export * from "./Policy";
export * from "./PreparedStatements";
export * from "./ProcClause";
export * from "./Procedure";
export * from "./ProceduralLanguage";
export * from "./Program";
export * from "./Publication";
export * from "./RenameTable";
export * from "./Role";
export * from "./Schema";
export * from "./Select";
export * from "./Sequence";
export * from "./dialects/Sqlite";
export * from "./Statement";
export * from "./Subscription";
export * from "./Transaction";
export * from "./Trigger";
export * from "./Truncate";
export * from "./Type";
export * from "./Update";
export * from "./Vacuum";
export * from "./View";
export * from "./WindowFrame";

import { Alias } from "./Alias";
import { AllAlterActionNodes } from "./AlterAction";
import { AllAlterTableNodes } from "./AlterTable";
import { AllAnalyzeNodes } from "./Analyze";
import { AllBigqueryNodes } from "./dialects/Bigquery";
import { AllCastNodes } from "./Cast";
import { AllColumns, Keyword } from "./Base";
import { AllCommentNodes } from "./Comment";
import { AllConstraintNodes } from "./Constraint";
import { AllCreateTableNodes } from "./CreateTable";
import { AllDataTypeNodes } from "./DataType";
import { AllDclNodes } from "./Dcl";
import { AllDeleteNodes } from "./Delete";
import { AllDomainNodes } from "./Domain";
import { AllExplainNodes } from "./Explain";
import { AllExprNodes } from "./Expr";
import { AllExtensionNodes } from "./Extension";
import { AllFrameNodes } from "./WindowFrame";
import { AllFuncCallNodes } from "./FuncCall";
import { AllFunctionNodes } from "./Function";
import { AllIndexNodes } from "./Index";
import { AllInsertNodes } from "./Insert";
import { AllMergeNodes } from "./Merge";
import { AllMysqlNodes } from "./dialects/Mysql";
import { AllOtherClauses } from "./OtherClauses";
import { AllParameterNodes } from "./Parameter";
import { AllPolicyNodes } from "./Policy";
import { AllPostgresqlNodes } from "./dialects/Postgresql";
import { AllPreparedStatementNodes } from "./PreparedStatements";
import { AllProcClauseNodes } from "./ProcClause";
import { AllProceduralNodes } from "./ProceduralLanguage";
import { AllProcedureNodes } from "./Procedure";
import { AllPublicationNodes } from "./Publication";
import { AllRenameTableNodes } from "./RenameTable";
import { AllRoleNodes } from "./Role";
import { AllSelectNodes } from "./Select";
import { AllSequenceNodes } from "./Sequence";
import { AllSqliteNodes } from "./dialects/Sqlite";
import { AllSubscriptionNodes } from "./Subscription";
import { AllTransactionNodes } from "./Transaction";
import { AllTriggerNodes } from "./Trigger";
import { AllTypeNodes } from "./Type";
import { AllUpdateNodes } from "./Update";
import { AllVacuumNodes } from "./Vacuum";
import { AllViewNodes } from "./View";
import { Program } from "./Program";
import { Statement } from "./Statement";
import { Literal } from "./Literal";

export type Node =
  | Alias
  | AllAlterActionNodes
  | AllAlterTableNodes
  | AllAnalyzeNodes
  | AllBigqueryNodes
  | AllCastNodes
  | AllColumns
  | AllCommentNodes
  | AllConstraintNodes
  | AllCreateTableNodes
  | AllDataTypeNodes
  | AllDclNodes
  | AllDeleteNodes
  | AllDomainNodes
  | AllExplainNodes
  | AllExprNodes
  | AllExtensionNodes
  | AllFrameNodes
  | AllFuncCallNodes
  | AllFunctionNodes
  | AllIndexNodes
  | AllInsertNodes
  | AllMergeNodes
  | AllMysqlNodes
  | AllOtherClauses
  | AllParameterNodes
  | AllPostgresqlNodes
  | AllPolicyNodes
  | AllPreparedStatementNodes
  | AllProcClauseNodes
  | AllProceduralNodes
  | AllProcedureNodes
  | AllPublicationNodes
  | AllRenameTableNodes
  | AllRoleNodes
  | AllSelectNodes
  | AllSequenceNodes
  | AllSqliteNodes
  | AllSubscriptionNodes
  | AllTransactionNodes
  | AllTriggerNodes
  | AllTypeNodes
  | AllUpdateNodes
  | AllVacuumNodes
  | AllViewNodes
  | Literal
  | Keyword
  | Program
  | Statement;
