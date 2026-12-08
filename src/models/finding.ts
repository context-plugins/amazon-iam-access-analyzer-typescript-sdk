import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSourceSchema, type FindingSource } from "./finding-source.js";

export type Finding = {
  /** The ID of the finding. */
  id: string;
  /** The external principal that has access to a resource within the zone of trust. */
  principal?: Record<string, string>;
  /**
   * The action in the analyzed policy statement that an external principal has permission to use.
   */
  action?: string[];
  /** The resource that an external principal has access to. */
  resource?: string;
  /**
   * Indicates whether the policy that generated the finding allows public access to the resource.
   */
  isPublic?: boolean;
  /** The type of the resource identified in the finding. */
  resourceType: string;
  /** The condition in the analyzed policy statement that resulted in a finding. */
  condition: Record<string, string>;
  /** The time at which the finding was generated. */
  createdAt: Date;
  /** The time at which the resource was analyzed. */
  analyzedAt: Date;
  /** The time at which the finding was updated. */
  updatedAt: Date;
  /** The current status of the finding. */
  status: string;
  /** The Amazon Web Services account ID that owns the resource. */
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

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    id: s.string(),
    principal: s.optional(s.record(s.string(), s.string())),
    action: s.optional(s.array(s.string())),
    resource: s.optional(s.string()),
    isPublic: s.optional(s.boolean()),
    resourceType: s.string(),
    condition: s.record(s.string(), s.string()),
    createdAt: s.dateTime(),
    analyzedAt: s.dateTime(),
    updatedAt: s.dateTime(),
    status: s.string(),
    resourceOwnerAccount: s.string(),
    error: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => findingSourceSchema))),
    resourceControlPolicyRestriction: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
