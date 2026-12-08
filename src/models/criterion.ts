import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Criterion = {
  /** An "equals" operator to match for the filter used to create the rule. */
  eq?: string[];
  /** A "not equals" operator to match for the filter used to create the rule. */
  neq?: string[];
  /** A "contains" operator to match for the filter used to create the rule. */
  contains?: string[];
  /** An "exists" operator to match for the filter used to create the rule. */
  exists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const criterionSchema: Schema<Criterion> = s.object<Criterion>(
  {
    eq: s.optional(s.array(s.string())),
    neq: s.optional(s.array(s.string())),
    contains: s.optional(s.array(s.string())),
    exists: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
