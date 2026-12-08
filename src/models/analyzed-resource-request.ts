import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyzedResourceRequest = {
  /** The ARN of the analyzer to retrieve a list of analyzed resources from. */
  analyzerArn: string;
  /** The type of resource. */
  resourceType?: string;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzedResourceRequestSchema: Schema<AnalyzedResourceRequest> =
  s.object<AnalyzedResourceRequest>(
    {
      analyzerArn: s.string(),
      resourceType: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
