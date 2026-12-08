import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSourceDetailSchema, type FindingSourceDetail } from "./finding-source-detail.js";

export type FindingSource = {
  /** Indicates the type of access that generated the finding. */
  type: string;
  detail?: FindingSourceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSourceSchema: Schema<FindingSource> = s.object<FindingSource>(
  {
    type: s.string(),
    detail: s.optional(s.lazy(() => findingSourceDetailSchema)),
  },
  { additionalProperties: s.json() },
);
