import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSummarySchema, type ReasonSummary } from "./reason-summary.js";

export type CheckAccessNotGrantedResponse = {
  /**
   * The result of the check for whether the access is allowed. If the result is PASS, the specified
   * policy doesn't allow any of the specified permissions in the access object. If the result is
   * FAIL, the specified policy might allow some or all of the permissions in the access object.
   */
  result?: string;
  /** The message indicating whether the specified access is allowed. */
  message?: string;
  /** A description of the reasoning of the result. */
  reasons?: ReasonSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkAccessNotGrantedResponseSchema: Schema<CheckAccessNotGrantedResponse> =
  s.object<CheckAccessNotGrantedResponse>(
    {
      result: s.optional(s.string()),
      message: s.optional(s.string()),
      reasons: s.optional(s.array(s.lazy(() => reasonSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
