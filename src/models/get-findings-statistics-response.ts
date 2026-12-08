import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingsStatisticsSchema, type FindingsStatistics } from "./findings-statistics.js";

export type GetFindingsStatisticsResponse = {
  /** A group of external access or unused access findings statistics. */
  findingsStatistics?: FindingsStatistics[];
  /**
   * The time at which the retrieval of the findings statistics was last updated. If the findings
   * statistics have not been previously retrieved for the specified analyzer, this field will not
   * be populated.
   */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsStatisticsResponseSchema: Schema<GetFindingsStatisticsResponse> =
  s.object<GetFindingsStatisticsResponse>(
    {
      findingsStatistics: s.optional(s.array(s.lazy(() => findingsStatisticsSchema))),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
