import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingAggregationAccountDetailsSchema,
  type FindingAggregationAccountDetails,
} from "./finding-aggregation-account-details.js";
import {
  unusedAccessTypeStatisticsSchema,
  type UnusedAccessTypeStatistics,
} from "./unused-access-type-statistics.js";

export type UnusedAccessFindingsStatistics = {
  /**
   * A list of details about the total number of findings for each type of unused access for the
   * analyzer.
   */
  unusedAccessTypeStatistics?: UnusedAccessTypeStatistics[];
  /**
   * A list of one to ten Amazon Web Services accounts that have the most active findings for the
   * unused access analyzer.
   */
  topAccounts?: FindingAggregationAccountDetails[];
  /** The total number of active findings for the unused access analyzer. */
  totalActiveFindings?: number;
  /** The total number of archived findings for the unused access analyzer. */
  totalArchivedFindings?: number;
  /** The total number of resolved findings for the unused access analyzer. */
  totalResolvedFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedAccessFindingsStatisticsSchema: Schema<UnusedAccessFindingsStatistics> =
  s.object<UnusedAccessFindingsStatistics>(
    {
      unusedAccessTypeStatistics: s.optional(s.array(s.lazy(() => unusedAccessTypeStatisticsSchema))),
      topAccounts: s.optional(s.array(s.lazy(() => findingAggregationAccountDetailsSchema))),
      totalActiveFindings: s.optional(s.int()),
      totalArchivedFindings: s.optional(s.int()),
      totalResolvedFindings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
