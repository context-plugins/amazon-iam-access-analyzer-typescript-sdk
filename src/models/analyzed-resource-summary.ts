import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyzedResourceSummary = {
  /** The ARN of the analyzed resource. */
  resourceArn: string;
  /** The Amazon Web Services account ID that owns the resource. */
  resourceOwnerAccount: string;
  /** The type of resource that was analyzed. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzedResourceSummarySchema: Schema<AnalyzedResourceSummary> =
  s.object<AnalyzedResourceSummary>(
    {
      resourceArn: s.string(),
      resourceOwnerAccount: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
