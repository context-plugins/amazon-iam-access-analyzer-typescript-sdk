import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerSummarySchema, type AnalyzerSummary } from "./analyzer-summary.js";

export type GetAnalyzerResponse = {
  analyzer: AnalyzerSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnalyzerResponseSchema: Schema<GetAnalyzerResponse> = s.object<GetAnalyzerResponse>(
  {
    analyzer: analyzerSummarySchema,
  },
  { additionalProperties: s.json() },
);
