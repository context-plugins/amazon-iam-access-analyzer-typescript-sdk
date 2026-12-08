import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedAccessTypeStatistics = {
  /** The type of unused access. */
  unusedAccessType?: string;
  /** The total number of findings for the specified unused access type. */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedAccessTypeStatisticsSchema: Schema<UnusedAccessTypeStatistics> =
  s.object<UnusedAccessTypeStatistics>(
    {
      unusedAccessType: s.optional(s.string()),
      total: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
