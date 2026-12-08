import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyGeneration = {
  /**
   * The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with
   * GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to
   * cancel the policy generation request.
   */
  jobId: string;
  /** The ARN of the IAM entity (user or role) for which you are generating a policy. */
  principalArn: string;
  /** The status of the policy generation request. */
  status: string;
  /** A timestamp of when the policy generation started. */
  startedOn: Date;
  /** A timestamp of when the policy generation was completed. */
  completedOn?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGenerationSchema: Schema<PolicyGeneration> = s.object<PolicyGeneration>(
  {
    jobId: s.string(),
    principalArn: s.string(),
    status: s.string(),
    startedOn: s.dateTime(),
    completedOn: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
