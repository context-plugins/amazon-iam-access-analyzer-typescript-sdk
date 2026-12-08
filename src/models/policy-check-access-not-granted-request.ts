import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessSchema, type Access } from "./access.js";

export type PolicyCheckAccessNotGrantedRequest = {
  /** The JSON policy document to use as the content for the policy. */
  policyDocument: string;
  /**
   * An access object containing the permissions that shouldn't be granted by the specified policy.
   * If only actions are specified, IAM Access Analyzer checks for access to peform at least one of
   * the actions on any resource in the policy. If only resources are specified, then IAM Access
   * Analyzer checks for access to perform any action on at least one of the resources. If both
   * actions and resources are specified, IAM Access Analyzer checks for access to perform at least
   * one of the specified actions on at least one of the specified resources.
   */
  access: Access[];
  /**
   * The type of policy. Identity policies grant permissions to IAM principals. Identity policies
   * include managed and inline policies for IAM roles, users, and groups. Resource policies grant
   * permissions on Amazon Web Services resources. Resource policies include trust policies for IAM
   * roles and bucket policies for Amazon S3 buckets.
   */
  policyType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyCheckAccessNotGrantedRequestSchema: Schema<PolicyCheckAccessNotGrantedRequest> =
  s.object<PolicyCheckAccessNotGrantedRequest>(
    {
      policyDocument: s.string(),
      access: s.array(s.lazy(() => accessSchema)),
      policyType: s.string(),
    },
    { additionalProperties: s.json() },
  );
