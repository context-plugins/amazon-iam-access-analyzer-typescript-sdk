import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";

export type AnalyzerArchiveRuleRequestUpdateArchiveRule = {
  /** A filter to match for the rules to update. Only rules that match the filter are updated. */
  filter: Record<string, Criterion>;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerArchiveRuleRequestUpdateArchiveRuleSchema: Schema<AnalyzerArchiveRuleRequestUpdateArchiveRule> =
  s.object<AnalyzerArchiveRuleRequestUpdateArchiveRule>(
    {
      filter: s.record(
        s.string(),
        s.lazy(() => criterionSchema),
      ),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
