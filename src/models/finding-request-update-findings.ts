import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingRequestUpdateFindings = {
  /** The ARN of the analyzer that generated the findings to update. */
  analyzerArn: string;
  /**
   * The state represents the action to take to update the finding Status. Use ARCHIVE to change an
   * Active finding to an Archived finding. Use ACTIVE to change an Archived finding to an Active
   * finding.
   */
  status: string;
  /** The IDs of the findings to update. */
  ids?: string[];
  /** The ARN of the resource identified in the finding. */
  resourceArn?: string;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingRequestUpdateFindingsSchema: Schema<FindingRequestUpdateFindings> =
  s.object<FindingRequestUpdateFindings>(
    {
      analyzerArn: s.string(),
      status: s.string(),
      ids: s.optional(s.array(s.string())),
      resourceArn: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
