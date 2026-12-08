import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveRuleSummarySchema, type ArchiveRuleSummary } from "./archive-rule-summary.js";

export type GetArchiveRuleResponse = {
  archiveRule: ArchiveRuleSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getArchiveRuleResponseSchema: Schema<GetArchiveRuleResponse> = s.object<GetArchiveRuleResponse>(
  {
    archiveRule: archiveRuleSummarySchema,
  },
  { additionalProperties: s.json() },
);
