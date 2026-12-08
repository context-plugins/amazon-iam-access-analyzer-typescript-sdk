import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSourceSchema, type FindingSource } from "./finding-source.js";

export type InternalAccessDetails = {
  /** The action in the analyzed policy statement that has internal access permission to use. */
  action?: string[];
  /** The condition in the analyzed policy statement that resulted in an internal access finding. */
  condition?: Record<string, string>;
  /** The principal that has access to a resource within the internal environment. */
  principal?: Record<string, string>;
  /**
   * The Amazon Web Services account ID that owns the principal identified in the internal access
   * finding.
   */
  principalOwnerAccount?: string;
  /**
   * The type of internal access identified in the finding. This indicates how the access is granted
   * within your Amazon Web Services environment.
   */
  accessType?: string;
  /**
   * The type of principal identified in the internal access finding, such as IAM role or IAM user.
   */
  principalType?: string;
  /**
   * The sources of the internal access finding. This indicates how the access that generated the
   * finding is granted within your Amazon Web Services environment.
   */
  sources?: FindingSource[];
  /**
   * The type of restriction applied to the finding by the resource owner with an Organizations
   * resource control policy (RCP). APPLICABLE: There is an RCP present in the organization but IAM
   * Access Analyzer does not include it in the evaluation of effective permissions. For example, if
   * s3:DeleteObject is blocked by the RCP and the restriction is APPLICABLE, then s3:DeleteObject
   * would still be included in the list of actions for the finding. Only applicable to internal
   * access findings with the account as the zone of trust. FAILED_TO_EVALUATE_RCP: There was an
   * error evaluating the RCP. NOT_APPLICABLE
   */
  resourceControlPolicyRestriction?: string;
  /**
   * The type of restriction applied to the finding by an Organizations service control policy
   * (SCP). APPLICABLE: There is an SCP present in the organization but IAM Access Analyzer does not
   * include it in the evaluation of effective permissions. Only applicable to internal access
   * findings with the account as the zone of trust. FAILED_TO_EVALUATE_SCP: There was an error
   * evaluating the SCP. NOT_APPLICABLE: There was no SCP present in the organization. For internal
   * access findings with the account as the zone of trust, NOT_APPLICABLE could also indicate that
   * there was no SCP applicable to the principa
   */
  serviceControlPolicyRestriction?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessDetailsSchema: Schema<InternalAccessDetails> = s.object<InternalAccessDetails>(
  {
    action: s.optional(s.array(s.string())),
    condition: s.optional(s.record(s.string(), s.string())),
    principal: s.optional(s.record(s.string(), s.string())),
    principalOwnerAccount: s.optional(s.string()),
    accessType: s.optional(s.string()),
    principalType: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => findingSourceSchema))),
    resourceControlPolicyRestriction: s.optional(s.string()),
    serviceControlPolicyRestriction: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
