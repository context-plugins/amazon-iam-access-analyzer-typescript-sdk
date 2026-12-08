import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailSchema, type Trail } from "./trail.js";

export type CloudTrailDetails = {
  /** A Trail object that contains settings for a trail. */
  trails: Trail[];
  /**
   * The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and
   * service last accessed information.
   */
  accessRole: string;
  /**
   * The start of the time range for which IAM Access Analyzer reviews your CloudTrail events.
   * Events with a timestamp before this time are not considered to generate a policy.
   */
  startTime: Date;
  /**
   * The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events
   * with a timestamp after this time are not considered to generate a policy. If this is not
   * included in the request, the default value is the current time.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudTrailDetailsSchema: Schema<CloudTrailDetails> = s.object<CloudTrailDetails>(
  {
    trails: s.array(s.lazy(() => trailSchema)),
    accessRole: s.string(),
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
