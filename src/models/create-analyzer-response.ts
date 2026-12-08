import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAnalyzerResponse = {
  /** The ARN of the analyzer that was created by the request. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnalyzerResponseSchema: Schema<CreateAnalyzerResponse> = s.object<CreateAnalyzerResponse>(
  {
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
