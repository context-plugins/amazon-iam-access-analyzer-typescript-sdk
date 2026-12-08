import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type Findingv2Request = {
  /** The ARN of the analyzer to retrieve findings from. */
  analyzerArn: string;
  /** A filter to match for the findings to return. */
  filter?: Record<string, Criterion>;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  sort?: SortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingv2RequestSchema: Schema<Findingv2Request> = s.object<Findingv2Request>(
  {
    analyzerArn: s.string(),
    filter: s.optional(
      s.record(
        s.string(),
        s.lazy(() => criterionSchema),
      ),
    ),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sort: s.optional(s.lazy(() => sortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
