import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeDetailsSchema, type ResourceTypeDetails } from "./resource-type-details.js";

export type ExternalAccessFindingsStatistics = {
  /**
   * The total number of active cross-account and public findings for each resource type of the
   * specified external access analyzer.
   */
  resourceTypeStatistics?: Record<string, ResourceTypeDetails>;
  /** The number of active findings for the specified external access analyzer. */
  totalActiveFindings?: number;
  /** The number of archived findings for the specified external access analyzer. */
  totalArchivedFindings?: number;
  /** The number of resolved findings for the specified external access analyzer. */
  totalResolvedFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalAccessFindingsStatisticsSchema: Schema<ExternalAccessFindingsStatistics> =
  s.object<ExternalAccessFindingsStatistics>(
    {
      resourceTypeStatistics: s.optional(
        s.record(
          s.string(),
          s.lazy(() => resourceTypeDetailsSchema),
        ),
      ),
      totalActiveFindings: s.optional(s.int()),
      totalArchivedFindings: s.optional(s.int()),
      totalResolvedFindings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
