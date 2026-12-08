import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSourceSchema, type FindingSource } from "./finding-source.js";

export type ExternalAccessDetails = {
  /**
   * The action in the analyzed policy statement that an external principal has permission to use.
   */
  action?: string[];
  /** The condition in the analyzed policy statement that resulted in an external access finding. */
  condition: Record<string, string>;
  /** Specifies whether the external access finding is public. */
  isPublic?: boolean;
  /** The external principal that has access to a resource within the zone of trust. */
  principal?: Record<string, string>;
  /**
   * The sources of the external access finding. This indicates how the access that generated the
   * finding is granted. It is populated for Amazon S3 bucket findings.
   */
  sources?: FindingSource[];
  /**
   * The type of restriction applied to the finding by the resource owner with an Organizations
   * resource control policy (RCP). APPLICABLE: There is an RCP present in the organization but IAM
   * Access Analyzer does not include it in the evaluation of effective permissions. For example, if
   * s3:DeleteObject is blocked by the RCP and the restriction is APPLICABLE, then s3:DeleteObject
   * would still be included in the list of actions for the finding. FAILED_TO_EVALUATE_RCP: There
   * was an error evaluating the RCP. NOT_APPLICABLE: There was no RCP present in the organization,
   * or there was no RCP applicable to t
   */
  resourceControlPolicyRestriction?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalAccessDetailsSchema: Schema<ExternalAccessDetails> = s.object<ExternalAccessDetails>(
  {
    action: s.optional(s.array(s.string())),
    condition: s.record(s.string(), s.string()),
    isPublic: s.optional(s.boolean()),
    principal: s.optional(s.record(s.string(), s.string())),
    sources: s.optional(s.array(s.lazy(() => findingSourceSchema))),
    resourceControlPolicyRestriction: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
