import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSummarySchema, type ReasonSummary } from "./reason-summary.js";

export type CheckNoNewAccessResponse = {
  /**
   * The result of the check for new access. If the result is PASS, no new access is allowed by the
   * updated policy. If the result is FAIL, the updated policy might allow new access.
   */
  result?: string;
  /** The message indicating whether the updated policy allows new access. */
  message?: string;
  /** A description of the reasoning of the result. */
  reasons?: ReasonSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkNoNewAccessResponseSchema: Schema<CheckNoNewAccessResponse> =
  s.object<CheckNoNewAccessResponse>(
    {
      result: s.optional(s.string()),
      message: s.optional(s.string()),
      reasons: s.optional(s.array(s.lazy(() => reasonSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
