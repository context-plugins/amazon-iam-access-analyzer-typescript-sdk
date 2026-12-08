import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internalAccessResourceTypeDetailsSchema,
  type InternalAccessResourceTypeDetails,
} from "./internal-access-resource-type-details.js";

export type InternalAccessFindingsStatistics = {
  /**
   * The total number of active findings for each resource type of the specified internal access
   * analyzer.
   */
  resourceTypeStatistics?: Record<string, InternalAccessResourceTypeDetails>;
  /** The number of active findings for the specified internal access analyzer. */
  totalActiveFindings?: number;
  /** The number of archived findings for the specified internal access analyzer. */
  totalArchivedFindings?: number;
  /** The number of resolved findings for the specified internal access analyzer. */
  totalResolvedFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessFindingsStatisticsSchema: Schema<InternalAccessFindingsStatistics> =
  s.object<InternalAccessFindingsStatistics>(
    {
      resourceTypeStatistics: s.optional(
        s.record(
          s.string(),
          s.lazy(() => internalAccessResourceTypeDetailsSchema),
        ),
      ),
      totalActiveFindings: s.optional(s.int()),
      totalArchivedFindings: s.optional(s.int()),
      totalResolvedFindings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
