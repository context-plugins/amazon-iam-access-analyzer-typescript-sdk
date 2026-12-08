import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSummarySchema, type ReasonSummary } from "./reason-summary.js";

export type CheckNoPublicAccessResponse = {
  /**
   * The result of the check for public access to the specified resource type. If the result is
   * PASS, the policy doesn't allow public access to the specified resource type. If the result is
   * FAIL, the policy might allow public access to the specified resource type.
   */
  result?: string;
  /** The message indicating whether the specified policy allows public access to resources. */
  message?: string;
  /**
   * A list of reasons why the specified resource policy grants public access for the resource type.
   */
  reasons?: ReasonSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkNoPublicAccessResponseSchema: Schema<CheckNoPublicAccessResponse> =
  s.object<CheckNoPublicAccessResponse>(
    {
      result: s.optional(s.string()),
      message: s.optional(s.string()),
      reasons: s.optional(s.array(s.lazy(() => reasonSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
