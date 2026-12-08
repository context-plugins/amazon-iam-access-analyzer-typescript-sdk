import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailPropertiesSchema, type TrailProperties } from "./trail-properties.js";

export type CloudTrailProperties = {
  /** A TrailProperties object that contains settings for trail properties. */
  trailProperties: TrailProperties[];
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
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudTrailPropertiesSchema: Schema<CloudTrailProperties> = s.object<CloudTrailProperties>(
  {
    trailProperties: s.array(s.lazy(() => trailPropertiesSchema)),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
