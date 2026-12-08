import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudTrailPropertiesSchema, type CloudTrailProperties } from "./cloud-trail-properties.js";

export type GeneratedPolicyProperties = {
  /**
   * This value is set to true if the generated policy contains all possible actions for a service
   * that IAM Access Analyzer identified from the CloudTrail trail that you specified, and false
   * otherwise.
   */
  isComplete?: boolean;
  /** The ARN of the IAM entity (user or role) for which you are generating a policy. */
  principalArn: string;
  cloudTrailProperties?: CloudTrailProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatedPolicyPropertiesSchema: Schema<GeneratedPolicyProperties> =
  s.object<GeneratedPolicyProperties>(
    {
      isComplete: s.optional(s.boolean()),
      principalArn: s.string(),
      cloudTrailProperties: s.optional(s.lazy(() => cloudTrailPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
