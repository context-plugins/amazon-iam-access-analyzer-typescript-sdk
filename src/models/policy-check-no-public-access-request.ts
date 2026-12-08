import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyCheckNoPublicAccessRequest = {
  /** The JSON policy document to evaluate for public access. */
  policyDocument: string;
  /**
   * The type of resource to evaluate for public access. For example, to check for public access to
   * Amazon S3 buckets, you can choose AWS::S3::Bucket for the resource type. For resource types not
   * supported as valid values, IAM Access Analyzer will return an error.
   */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyCheckNoPublicAccessRequestSchema: Schema<PolicyCheckNoPublicAccessRequest> =
  s.object<PolicyCheckNoPublicAccessRequest>(
    {
      policyDocument: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
