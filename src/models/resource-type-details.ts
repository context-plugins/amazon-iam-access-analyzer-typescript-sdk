import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceTypeDetails = {
  /** The total number of active public findings for the resource type. */
  totalActivePublic?: number;
  /** The total number of active cross-account findings for the resource type. */
  totalActiveCrossAccount?: number;
  /** The total number of active errors for the resource type. */
  totalActiveErrors?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTypeDetailsSchema: Schema<ResourceTypeDetails> = s.object<ResourceTypeDetails>(
  {
    totalActivePublic: s.optional(s.int()),
    totalActiveCrossAccount: s.optional(s.int()),
    totalActiveErrors: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
