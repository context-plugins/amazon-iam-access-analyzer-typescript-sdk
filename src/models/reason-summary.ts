import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReasonSummary = {
  /** A description of the reasoning of a result of checking for access. */
  description?: string;
  /** The index number of the reason statement. */
  statementIndex?: number;
  /** The identifier for the reason statement. */
  statementId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reasonSummarySchema: Schema<ReasonSummary> = s.object<ReasonSummary>(
  {
    description: s.optional(s.string()),
    statementIndex: s.optional(s.int()),
    statementId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
