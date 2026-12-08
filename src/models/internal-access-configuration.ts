import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internalAccessAnalysisRuleSchema,
  type InternalAccessAnalysisRule,
} from "./internal-access-analysis-rule.js";

export type InternalAccessConfiguration = {
  analysisRule?: InternalAccessAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessConfigurationSchema: Schema<InternalAccessConfiguration> =
  s.object<InternalAccessConfiguration>(
    {
      analysisRule: s.optional(s.lazy(() => internalAccessAnalysisRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
