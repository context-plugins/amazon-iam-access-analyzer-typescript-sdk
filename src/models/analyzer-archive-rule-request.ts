import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";

export type AnalyzerArchiveRuleRequest = {
  /** The name of the rule to create. */
  ruleName: string;
  /** The criteria for the rule. */
  filter: Record<string, Criterion>;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerArchiveRuleRequestSchema: Schema<AnalyzerArchiveRuleRequest> =
  s.object<AnalyzerArchiveRuleRequest>(
    {
      ruleName: s.string(),
      filter: s.record(
        s.string(),
        s.lazy(() => criterionSchema),
      ),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
