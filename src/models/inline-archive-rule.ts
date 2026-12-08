import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";

export type InlineArchiveRule = {
  /** The name of the rule. */
  ruleName: string;
  /** The condition and values for a criterion. */
  filter: Record<string, Criterion>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineArchiveRuleSchema: Schema<InlineArchiveRule> = s.object<InlineArchiveRule>(
  {
    ruleName: s.string(),
    filter: s.record(
      s.string(),
      s.lazy(() => criterionSchema),
    ),
  },
  { additionalProperties: s.json() },
);
