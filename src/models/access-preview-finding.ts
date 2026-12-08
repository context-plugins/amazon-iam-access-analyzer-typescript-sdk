import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSourceSchema, type FindingSource } from "./finding-source.js";

export type AccessPreviewFinding = {
  /**
   * The ID of the access preview finding. This ID uniquely identifies the element in the list of
   * access preview findings and is not related to the finding ID in Access Analyzer.
   */
  id: string;
  /** The existing ID of the finding in IAM Access Analyzer, provided only for existing findings. */
  existingFindingId?: string;
  /** The existing status of the finding, provided only for existing findings. */
  existingFindingStatus?: string;
  /** The external principal that has access to a resource within the zone of trust. */
  principal?: Record<string, string>;
  /**
   * The action in the analyzed policy statement that an external principal has permission to
   * perform.
   */
  action?: string[];
  /** The condition in the analyzed policy statement that resulted in a finding. */
  condition?: Record<string, string>;
  /**
   * The resource that an external principal has access to. This is the resource associated with the
   * access preview.
   */
  resource?: string;
  /**
   * Indicates whether the policy that generated the finding allows public access to the resource.
   */
  isPublic?: boolean;
  /** The type of the resource that can be accessed in the finding. */
  resourceType: string;
  /** The time at which the access preview finding was created. */
  createdAt: Date;
  /**
   * Provides context on how the access preview finding compares to existing access identified in
   * IAM Access Analyzer. New - The finding is for newly-introduced access. Unchanged - The preview
   * finding is an existing finding that would remain unchanged. Changed - The preview finding is an
   * existing finding with a change in status. For example, a Changed finding with preview status
   * Resolved and existing status Active indicates the existing Active finding would become Resolved
   * as a result of the proposed permissions change.
   */
  changeType: string;
  /**
   * The preview status of the finding. This is what the status of the finding would be after
   * permissions deployment. For example, a Changed finding with preview status Resolved and
   * existing status Active indicates the existing Active finding would become Resolved as a result
   * of the proposed permissions change.
   */
  status: string;
  /**
   * The Amazon Web Services account ID that owns the resource. For most Amazon Web Services
   * resources, the owning account is the account in which the resource was created.
   */
  resourceOwnerAccount: string;
  /** An error. */
  error?: string;
  /**
   * The sources of the finding. This indicates how the access that generated the finding is
   * granted. It is populated for Amazon S3 bucket findings.
   */
  sources?: FindingSource[];
  /**
   * The type of restriction applied to the finding by the resource owner with an Organizations
   * resource control policy (RCP).
   */
  resourceControlPolicyRestriction?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewFindingSchema: Schema<AccessPreviewFinding> = s.object<AccessPreviewFinding>(
  {
    id: s.string(),
    existingFindingId: s.optional(s.string()),
    existingFindingStatus: s.optional(s.string()),
    principal: s.optional(s.record(s.string(), s.string())),
    action: s.optional(s.array(s.string())),
    condition: s.optional(s.record(s.string(), s.string())),
    resource: s.optional(s.string()),
    isPublic: s.optional(s.boolean()),
    resourceType: s.string(),
    createdAt: s.dateTime(),
    changeType: s.string(),
    status: s.string(),
    resourceOwnerAccount: s.string(),
    error: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => findingSourceSchema))),
    resourceControlPolicyRestriction: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
