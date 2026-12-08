import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationError = {
  /** The error code for a failed retrieval of a recommendation for a finding. */
  code: string;
  /** The error message for a failed retrieval of a recommendation for a finding. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationErrorSchema: Schema<RecommendationError> = s.object<RecommendationError>(
  {
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
