import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validatePolicyFindingSchema, type ValidatePolicyFinding } from "./validate-policy-finding.js";

export type ValidatePolicyResponse = {
  /**
   * The list of findings in a policy returned by IAM Access Analyzer based on its suite of policy
   * checks.
   */
  findings: ValidatePolicyFinding[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePolicyResponseSchema: Schema<ValidatePolicyResponse> = s.object<ValidatePolicyResponse>(
  {
    findings: s.array(s.lazy(() => validatePolicyFindingSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
