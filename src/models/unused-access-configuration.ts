import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleSchema, type AnalysisRule } from "./analysis-rule.js";

export type UnusedAccessConfiguration = {
  /**
   * The specified access age in days for which to generate findings for unused access. For example,
   * if you specify 90 days, the analyzer will generate findings for IAM entities within the
   * accounts of the selected organization for any access that hasn't been used in 90 or more days
   * since the analyzer's last scan. You can choose a value between 1 and 365 days.
   */
  unusedAccessAge?: number;
  analysisRule?: AnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedAccessConfigurationSchema: Schema<UnusedAccessConfiguration> =
  s.object<UnusedAccessConfiguration>(
    {
      unusedAccessAge: s.optional(s.int()),
      analysisRule: s.optional(s.lazy(() => analysisRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
