import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartPolicyGenerationResponse = {
  /**
   * The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with
   * GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to
   * cancel the policy generation request.
   */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPolicyGenerationResponseSchema: Schema<StartPolicyGenerationResponse> =
  s.object<StartPolicyGenerationResponse>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
