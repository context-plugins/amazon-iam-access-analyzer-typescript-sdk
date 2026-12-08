import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SortCriteria = {
  /** The name of the attribute to sort on. */
  attributeName?: string;
  /** The sort order, ascending or descending. */
  orderBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortCriteriaSchema: Schema<SortCriteria> = s.object<SortCriteria>(
  {
    attributeName: s.optional(s.string()),
    orderBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
