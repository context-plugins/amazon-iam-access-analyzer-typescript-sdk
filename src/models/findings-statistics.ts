import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalAccessFindingsStatisticsSchema,
  type ExternalAccessFindingsStatistics,
} from "./external-access-findings-statistics.js";
import {
  internalAccessFindingsStatisticsSchema,
  type InternalAccessFindingsStatistics,
} from "./internal-access-findings-statistics.js";
import {
  unusedAccessFindingsStatisticsSchema,
  type UnusedAccessFindingsStatistics,
} from "./unused-access-findings-statistics.js";

/** Exactly one member is set. */
export type FindingsStatistics = {
  externalAccessFindingsStatistics?: ExternalAccessFindingsStatistics;
  internalAccessFindingsStatistics?: InternalAccessFindingsStatistics;
  unusedAccessFindingsStatistics?: UnusedAccessFindingsStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsStatisticsSchema: Schema<FindingsStatistics> = s.object<FindingsStatistics>(
  {
    externalAccessFindingsStatistics: s.optional(s.lazy(() => externalAccessFindingsStatisticsSchema)),
    internalAccessFindingsStatistics: s.optional(s.lazy(() => internalAccessFindingsStatisticsSchema)),
    unusedAccessFindingsStatistics: s.optional(s.lazy(() => unusedAccessFindingsStatisticsSchema)),
  },
  { additionalProperties: s.json() },
);
