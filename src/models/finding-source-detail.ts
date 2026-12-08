import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingSourceDetail = {
  /**
   * The ARN of the access point that generated the finding. The ARN format depends on whether the
   * ARN represents an access point or a multi-region access point.
   */
  accessPointArn?: string;
  /** The account of the cross-account access point that generated the finding. */
  accessPointAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSourceDetailSchema: Schema<FindingSourceDetail> = s.object<FindingSourceDetail>(
  {
    accessPointArn: s.optional(s.string()),
    accessPointAccount: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
