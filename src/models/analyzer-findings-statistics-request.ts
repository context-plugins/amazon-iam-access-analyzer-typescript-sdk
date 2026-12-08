import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyzerFindingsStatisticsRequest = {
  /** The ARN of the analyzer used to generate the statistics. */
  analyzerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerFindingsStatisticsRequestSchema: Schema<AnalyzerFindingsStatisticsRequest> =
  s.object<AnalyzerFindingsStatisticsRequest>(
    {
      analyzerArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
