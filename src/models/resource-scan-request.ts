import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceScanRequest = {
  /** The ARN of the analyzer to use to scan the policies applied to the specified resource. */
  analyzerArn: string;
  /** The ARN of the resource to scan. */
  resourceArn: string;
  /**
   * The Amazon Web Services account ID that owns the resource. For most Amazon Web Services
   * resources, the owning account is the account in which the resource was created.
   */
  resourceOwnerAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceScanRequestSchema: Schema<ResourceScanRequest> = s.object<ResourceScanRequest>(
  {
    analyzerArn: s.string(),
    resourceArn: s.string(),
    resourceOwnerAccount: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
