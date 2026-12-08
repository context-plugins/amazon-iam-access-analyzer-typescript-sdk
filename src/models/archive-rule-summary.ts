import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criterionSchema, type Criterion } from "./criterion.js";

export type ArchiveRuleSummary = {
  /** The name of the archive rule. */
  ruleName: string;
  /** A filter used to define the archive rule. */
  filter: Record<string, Criterion>;
  /** The time at which the archive rule was created. */
  createdAt: Date;
  /** The time at which the archive rule was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveRuleSummarySchema: Schema<ArchiveRuleSummary> = s.object<ArchiveRuleSummary>(
  {
    ruleName: s.string(),
    filter: s.record(
      s.string(),
      s.lazy(() => criterionSchema),
    ),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
