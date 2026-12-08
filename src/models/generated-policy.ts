import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GeneratedPolicy = {
  /**
   * The text to use as the content for the new policy. The policy is created using the CreatePolicy
   * action.
   */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatedPolicySchema: Schema<GeneratedPolicy> = s.object<GeneratedPolicy>(
  {
    policy: s.string(),
  },
  { additionalProperties: s.json() },
);
