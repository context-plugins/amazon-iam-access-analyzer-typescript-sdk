import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationErrorSchema, type RecommendationError } from "./recommendation-error.js";
import { recommendedStepSchema, type RecommendedStep } from "./recommended-step.js";

export type GetFindingRecommendationResponse = {
  /** The time at which the retrieval of the finding recommendation was started. */
  startedAt: Date;
  /** The time at which the retrieval of the finding recommendation was completed. */
  completedAt?: Date;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  error?: RecommendationError;
  /** The ARN of the resource of the finding. */
  resourceArn: string;
  /** A group of recommended steps for the finding. */
  recommendedSteps?: RecommendedStep[];
  /** The type of recommendation for the finding. */
  recommendationType: string;
  /** The status of the retrieval of the finding recommendation. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingRecommendationResponseSchema: Schema<GetFindingRecommendationResponse> =
  s.object<GetFindingRecommendationResponse>(
    {
      startedAt: s.dateTime(),
      completedAt: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
      error: s.optional(s.lazy(() => recommendationErrorSchema)),
      resourceArn: s.string(),
      recommendedSteps: s.optional(s.array(s.lazy(() => recommendedStepSchema))),
      recommendationType: s.string(),
      status: s.string(),
    },
    { additionalProperties: s.json() },
  );
