import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { substringSchema, type Substring } from "./substring.js";

/** Exactly one member is set. */
export type PathElement = {
  /** Refers to an index in a JSON array. */
  index?: number;
  /** Refers to a key in a JSON object. */
  key?: string;
  substring?: Substring;
  /** Refers to the value associated with a given key in a JSON object. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathElementSchema: Schema<PathElement> = s.object<PathElement>(
  {
    index: s.optional(s.int()),
    key: s.optional(s.string()),
    substring: s.optional(s.lazy(() => substringSchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
