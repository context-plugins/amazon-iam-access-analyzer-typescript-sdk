import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedPermissionsRecommendedStep = {
  /** The time at which the existing policy for the unused permissions finding was last updated. */
  policyUpdatedAt?: Date;
  /** A recommendation of whether to create or detach a policy for an unused permissions finding. */
  recommendedAction: string;
  /**
   * If the recommended action for the unused permissions finding is to replace the existing policy,
   * the contents of the recommended policy to replace the policy specified in the existingPolicyId
   * field.
   */
  recommendedPolicy?: string;
  /**
   * If the recommended action for the unused permissions finding is to detach a policy, the ID of
   * an existing policy to be detached.
   */
  existingPolicyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedPermissionsRecommendedStepSchema: Schema<UnusedPermissionsRecommendedStep> =
  s.object<UnusedPermissionsRecommendedStep>(
    {
      policyUpdatedAt: s.optional(s.dateTime()),
      recommendedAction: s.string(),
      recommendedPolicy: s.optional(s.string()),
      existingPolicyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
