import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyCheckNoNewAccessRequest = {
  /** The JSON policy document to use as the content for the updated policy. */
  newPolicyDocument: string;
  /** The JSON policy document to use as the content for the existing policy. */
  existingPolicyDocument: string;
  /**
   * The type of policy to compare. Identity policies grant permissions to IAM principals. Identity
   * policies include managed and inline policies for IAM roles, users, and groups. Resource
   * policies grant permissions on Amazon Web Services resources. Resource policies include trust
   * policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic
   * input such as identity policy or resource policy or a specific input such as managed policy or
   * Amazon S3 bucket policy.
   */
  policyType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyCheckNoNewAccessRequestSchema: Schema<PolicyCheckNoNewAccessRequest> =
  s.object<PolicyCheckNoNewAccessRequest>(
    {
      newPolicyDocument: s.string(),
      existingPolicyDocument: s.string(),
      policyType: s.string(),
    },
    { additionalProperties: s.json() },
  );
