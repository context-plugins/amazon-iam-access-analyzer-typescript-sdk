import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyGenerationDetails = {
  /** The ARN of the IAM entity (user or role) for which you are generating a policy. */
  principalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGenerationDetailsSchema: Schema<PolicyGenerationDetails> =
  s.object<PolicyGenerationDetails>(
    {
      principalArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
