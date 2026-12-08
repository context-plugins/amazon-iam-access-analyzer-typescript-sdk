import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type ValidatePolicyFinding = {
  /** A localized message that explains the finding and provides guidance on how to address it. */
  findingDetails: string;
  /**
   * The impact of the finding. Security warnings report when the policy allows access that we
   * consider overly permissive. Errors report when a part of the policy is not functional. Warnings
   * report non-security issues when a policy does not conform to policy writing best practices.
   * Suggestions recommend stylistic improvements in the policy that do not impact access.
   */
  findingType: string;
  /** The issue code provides an identifier of the issue associated with this finding. */
  issueCode: string;
  /** A link to additional documentation about the type of finding. */
  learnMoreLink: string;
  /**
   * The list of locations in the policy document that are related to the finding. The issue code
   * provides a summary of an issue identified by the finding.
   */
  locations: Location[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePolicyFindingSchema: Schema<ValidatePolicyFinding> = s.object<ValidatePolicyFinding>(
  {
    findingDetails: s.string(),
    findingType: s.string(),
    issueCode: s.string(),
    learnMoreLink: s.string(),
    locations: s.array(s.lazy(() => locationSchema)),
  },
  { additionalProperties: s.json() },
);
