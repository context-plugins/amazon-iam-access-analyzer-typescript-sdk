import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalAccessResourceTypeDetails = {
  /** The total number of active findings for the resource type in the internal access analyzer. */
  totalActiveFindings?: number;
  /**
   * The total number of resolved findings for the resource type in the internal access analyzer.
   */
  totalResolvedFindings?: number;
  /**
   * The total number of archived findings for the resource type in the internal access analyzer.
   */
  totalArchivedFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessResourceTypeDetailsSchema: Schema<InternalAccessResourceTypeDetails> =
  s.object<InternalAccessResourceTypeDetails>(
    {
      totalActiveFindings: s.optional(s.int()),
      totalResolvedFindings: s.optional(s.int()),
      totalArchivedFindings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
