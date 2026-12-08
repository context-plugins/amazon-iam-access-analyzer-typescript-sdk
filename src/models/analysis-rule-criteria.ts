import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisRuleCriteria = {
  /**
   * A list of Amazon Web Services account IDs to apply to the analysis rule criteria. The accounts
   * cannot include the organization analyzer owner account. Account IDs can only be applied to the
   * analysis rule criteria for organization-level analyzers. The list cannot include more than
   * 2,000 account IDs.
   */
  accountIds?: string[];
  /**
   * An array of key-value pairs to match for your resources. You can use the set of Unicode
   * letters, digits, whitespace, _, ., /, =, +, and -. For the tag key, you can specify a value
   * that is 1 to 128 characters in length and cannot be prefixed with aws:. For the tag value, you
   * can specify a value that is 0 to 256 characters in length. If the specified tag value is 0
   * characters, the rule is applied to all principals with the specified tag key.
   */
  resourceTags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleCriteriaSchema: Schema<AnalysisRuleCriteria> = s.object<AnalysisRuleCriteria>(
  {
    accountIds: s.optional(s.array(s.string())),
    resourceTags: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
