import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleCriteriaSchema, type AnalysisRuleCriteria } from "./analysis-rule-criteria.js";

export type AnalysisRule = {
  /**
   * A list of rules for the analyzer containing criteria to exclude from analysis. Entities that
   * meet the rule criteria will not generate findings.
   */
  exclusions?: AnalysisRuleCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleSchema: Schema<AnalysisRule> = s.object<AnalysisRule>(
  {
    exclusions: s.optional(s.array(s.lazy(() => analysisRuleCriteriaSchema))),
  },
  { additionalProperties: s.json() },
);
