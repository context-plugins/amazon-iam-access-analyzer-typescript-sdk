import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobErrorSchema, type JobError } from "./job-error.js";

export type JobDetails = {
  /**
   * The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with
   * GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to
   * cancel the policy generation request.
   */
  jobId: string;
  /** The status of the job request. */
  status: string;
  /** A timestamp of when the job was started. */
  startedOn: Date;
  /** A timestamp of when the job was completed. */
  completedOn?: Date;
  jobError?: JobError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsSchema: Schema<JobDetails> = s.object<JobDetails>(
  {
    jobId: s.string(),
    status: s.string(),
    startedOn: s.dateTime(),
    completedOn: s.optional(s.dateTime()),
    jobError: s.optional(s.lazy(() => jobErrorSchema)),
  },
  { additionalProperties: s.json() },
);
