import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerSummarySchema, type AnalyzerSummary } from "./analyzer-summary.js";

export type ListAnalyzersResponse = {
  /** The analyzers retrieved. */
  analyzers: AnalyzerSummary[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalyzersResponseSchema: Schema<ListAnalyzersResponse> = s.object<ListAnalyzersResponse>(
  {
    analyzers: s.array(s.lazy(() => analyzerSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
