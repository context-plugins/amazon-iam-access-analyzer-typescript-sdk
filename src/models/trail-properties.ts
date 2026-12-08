import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrailProperties = {
  /**
   * Specifies the ARN of the trail. The format of a trail ARN is
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail.
   */
  cloudTrailArn: string;
  /** A list of regions to get CloudTrail data from and analyze to generate a policy. */
  regions?: string[];
  /**
   * Possible values are true or false. If set to true, IAM Access Analyzer retrieves CloudTrail
   * data from all regions to analyze and generate a policy.
   */
  allRegions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trailPropertiesSchema: Schema<TrailProperties> = s.object<TrailProperties>(
  {
    cloudTrailArn: s.string(),
    regions: s.optional(s.array(s.string())),
    allRegions: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
