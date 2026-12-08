import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzedResourceSummarySchema, type AnalyzedResourceSummary } from "./analyzed-resource-summary.js";

export type ListAnalyzedResourcesResponse = {
  /** A list of resources that were analyzed. */
  analyzedResources: AnalyzedResourceSummary[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalyzedResourcesResponseSchema: Schema<ListAnalyzedResourcesResponse> =
  s.object<ListAnalyzedResourcesResponse>(
    {
      analyzedResources: s.array(s.lazy(() => analyzedResourceSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
