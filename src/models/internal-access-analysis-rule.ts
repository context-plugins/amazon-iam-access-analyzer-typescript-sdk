import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internalAccessAnalysisRuleCriteriaSchema,
  type InternalAccessAnalysisRuleCriteria,
} from "./internal-access-analysis-rule-criteria.js";

export type InternalAccessAnalysisRule = {
  /**
   * A list of rules for the internal access analyzer containing criteria to include in analysis.
   * Only resources that meet the rule criteria will generate findings.
   */
  inclusions?: InternalAccessAnalysisRuleCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessAnalysisRuleSchema: Schema<InternalAccessAnalysisRule> =
  s.object<InternalAccessAnalysisRule>(
    {
      inclusions: s.optional(s.array(s.lazy(() => internalAccessAnalysisRuleCriteriaSchema))),
    },
    { additionalProperties: s.json() },
  );
