import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";

export type AccessPreviewRequestListAccessPreviewFindings = {
  /** The ARN of the analyzer used to generate the access. */
  analyzerArn: string;
  /** Criteria to filter the returned findings. */
  filter?: Record<string, Criterion>;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewRequestListAccessPreviewFindingsSchema: Schema<AccessPreviewRequestListAccessPreviewFindings> =
  s.object<AccessPreviewRequestListAccessPreviewFindings>(
    {
      analyzerArn: s.string(),
      filter: s.optional(
        s.record(
          s.string(),
          s.lazy(() => criterionSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
