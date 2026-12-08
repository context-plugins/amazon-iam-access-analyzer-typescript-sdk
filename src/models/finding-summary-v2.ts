import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingSummaryV2 = {
  /**
   * The time at which the resource-based policy or IAM entity that generated the finding was
   * analyzed.
   */
  analyzedAt: Date;
  /** The time at which the finding was created. */
  createdAt: Date;
  /** The error that resulted in an Error finding. */
  error?: string;
  /** The ID of the finding. */
  id: string;
  /** The resource that the external principal has access to. */
  resource?: string;
  /** The type of the resource that the external principal has access to. */
  resourceType: string;
  /** The Amazon Web Services account ID that owns the resource. */
  resourceOwnerAccount: string;
  /** The status of the finding. */
  status: string;
  /** The time at which the finding was most recently updated. */
  updatedAt: Date;
  /**
   * The type of the access finding. For external access analyzers, the type is ExternalAccess. For
   * unused access analyzers, the type can be UnusedIAMRole, UnusedIAMUserAccessKey,
   * UnusedIAMUserPassword, or UnusedPermission. For internal access analyzers, the type is
   * InternalAccess.
   */
  findingType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSummaryV2Schema: Schema<FindingSummaryV2> = s.object<FindingSummaryV2>(
  {
    analyzedAt: s.dateTime(),
    createdAt: s.dateTime(),
    error: s.optional(s.string()),
    id: s.string(),
    resource: s.optional(s.string()),
    resourceType: s.string(),
    resourceOwnerAccount: s.string(),
    status: s.string(),
    updatedAt: s.dateTime(),
    findingType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
