import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingDetailsSchema, type FindingDetails } from "./finding-details.js";

export type GetFindingV2Response = {
  /**
   * The time at which the resource-based policy or IAM entity that generated the finding was
   * analyzed.
   */
  analyzedAt: Date;
  /** The time at which the finding was created. */
  createdAt: Date;
  /** An error. */
  error?: string;
  /** The ID of the finding to retrieve. */
  id: string;
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** The resource that generated the finding. */
  resource?: string;
  /** The type of the resource identified in the finding. */
  resourceType: string;
  /** Tye Amazon Web Services account ID that owns the resource. */
  resourceOwnerAccount: string;
  /** The status of the finding. */
  status: string;
  /** The time at which the finding was updated. */
  updatedAt: Date;
  /** A localized message that explains the finding and provides guidance on how to address it. */
  findingDetails: FindingDetails[];
  /**
   * The type of the finding. For external access analyzers, the type is ExternalAccess. For unused
   * access analyzers, the type can be UnusedIAMRole, UnusedIAMUserAccessKey, UnusedIAMUserPassword,
   * or UnusedPermission. For internal access analyzers, the type is InternalAccess.
   */
  findingType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingV2ResponseSchema: Schema<GetFindingV2Response> = s.object<GetFindingV2Response>(
  {
    analyzedAt: s.dateTime(),
    createdAt: s.dateTime(),
    error: s.optional(s.string()),
    id: s.string(),
    nextToken: s.optional(s.string()),
    resource: s.optional(s.string()),
    resourceType: s.string(),
    resourceOwnerAccount: s.string(),
    status: s.string(),
    updatedAt: s.dateTime(),
    findingDetails: s.array(s.lazy(() => findingDetailsSchema)),
    findingType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
