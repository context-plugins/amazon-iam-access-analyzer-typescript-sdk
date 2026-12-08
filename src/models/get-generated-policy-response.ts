import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generatedPolicyResultSchema, type GeneratedPolicyResult } from "./generated-policy-result.js";
import { jobDetailsSchema, type JobDetails } from "./job-details.js";

export type GetGeneratedPolicyResponse = {
  jobDetails: JobDetails;
  generatedPolicyResult: GeneratedPolicyResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGeneratedPolicyResponseSchema: Schema<GetGeneratedPolicyResponse> =
  s.object<GetGeneratedPolicyResponse>(
    {
      jobDetails: jobDetailsSchema,
      generatedPolicyResult: generatedPolicyResultSchema,
    },
    { additionalProperties: s.json() },
  );
