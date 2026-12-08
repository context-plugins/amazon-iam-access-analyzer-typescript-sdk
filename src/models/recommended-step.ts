import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unusedPermissionsRecommendedStepSchema,
  type UnusedPermissionsRecommendedStep,
} from "./unused-permissions-recommended-step.js";

/** Exactly one member is set. */
export type RecommendedStep = {
  unusedPermissionsRecommendedStep?: UnusedPermissionsRecommendedStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedStepSchema: Schema<RecommendedStep> = s.object<RecommendedStep>(
  {
    unusedPermissionsRecommendedStep: s.optional(s.lazy(() => unusedPermissionsRecommendedStepSchema)),
  },
  { additionalProperties: s.json() },
);
