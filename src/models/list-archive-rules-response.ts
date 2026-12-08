import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveRuleSummarySchema, type ArchiveRuleSummary } from "./archive-rule-summary.js";

export type ListArchiveRulesResponse = {
  /** A list of archive rules created for the specified analyzer. */
  archiveRules: ArchiveRuleSummary[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listArchiveRulesResponseSchema: Schema<ListArchiveRulesResponse> =
  s.object<ListArchiveRulesResponse>(
    {
      archiveRules: s.array(s.lazy(() => archiveRuleSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
