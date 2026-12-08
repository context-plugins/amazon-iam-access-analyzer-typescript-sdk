import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyzedResource = {
  /** The ARN of the resource that was analyzed. */
  resourceArn: string;
  /** The type of the resource that was analyzed. */
  resourceType: string;
  /** The time at which the finding was created. */
  createdAt: Date;
  /** The time at which the resource was analyzed. */
  analyzedAt: Date;
  /** The time at which the finding was updated. */
  updatedAt: Date;
  /**
   * Indicates whether the policy that generated the finding grants public access to the resource.
   */
  isPublic: boolean;
  /**
   * The actions that an external principal is granted permission to use by the policy that
   * generated the finding.
   */
  actions?: string[];
  /**
   * Indicates how the access that generated the finding is granted. This is populated for Amazon S3
   * bucket findings.
   */
  sharedVia?: string[];
  /** The current status of the finding generated from the analyzed resource. */
  status?: string;
  /** The Amazon Web Services account ID that owns the resource. */
  resourceOwnerAccount: string;
  /** An error message. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzedResourceSchema: Schema<AnalyzedResource> = s.object<AnalyzedResource>(
  {
    resourceArn: s.string(),
    resourceType: s.string(),
    createdAt: s.dateTime(),
    analyzedAt: s.dateTime(),
    updatedAt: s.dateTime(),
    isPublic: s.boolean(),
    actions: s.optional(s.array(s.string())),
    sharedVia: s.optional(s.array(s.string())),
    status: s.optional(s.string()),
    resourceOwnerAccount: s.string(),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
