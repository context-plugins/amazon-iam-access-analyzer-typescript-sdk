import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobError = {
  /** The job error code. */
  code: string;
  /**
   * Specific information about the error. For example, which service quota was exceeded or which
   * resource was not found.
   */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobErrorSchema: Schema<JobError> = s.object<JobError>(
  {
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
