import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type FindingRequest = {
  /** The ARN of the analyzer to retrieve findings from. */
  analyzerArn: string;
  /** A filter to match for the findings to return. */
  filter?: Record<string, Criterion>;
  sort?: SortCriteria;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingRequestSchema: Schema<FindingRequest> = s.object<FindingRequest>(
  {
    analyzerArn: s.string(),
    filter: s.optional(
      s.record(
        s.string(),
        s.lazy(() => criterionSchema),
      ),
    ),
    sort: s.optional(s.lazy(() => sortCriteriaSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
