import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  generatedPolicyPropertiesSchema,
  type GeneratedPolicyProperties,
} from "./generated-policy-properties.js";
import { generatedPolicySchema, type GeneratedPolicy } from "./generated-policy.js";

export type GeneratedPolicyResult = {
  properties: GeneratedPolicyProperties;
  /**
   * The text to use as the content for the new policy. The policy is created using the CreatePolicy
   * action.
   */
  generatedPolicies?: GeneratedPolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatedPolicyResultSchema: Schema<GeneratedPolicyResult> = s.object<GeneratedPolicyResult>(
  {
    properties: generatedPolicyPropertiesSchema,
    generatedPolicies: s.optional(s.array(s.lazy(() => generatedPolicySchema))),
  },
  { additionalProperties: s.json() },
);
