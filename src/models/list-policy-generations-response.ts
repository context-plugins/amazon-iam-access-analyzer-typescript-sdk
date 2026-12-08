import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGenerationSchema, type PolicyGeneration } from "./policy-generation.js";

export type ListPolicyGenerationsResponse = {
  /** A PolicyGeneration object that contains details about the generated policy. */
  policyGenerations: PolicyGeneration[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyGenerationsResponseSchema: Schema<ListPolicyGenerationsResponse> =
  s.object<ListPolicyGenerationsResponse>(
    {
      policyGenerations: s.array(s.lazy(() => policyGenerationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
