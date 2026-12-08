import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Substring = {
  /** The start index of the substring, starting from 0. */
  start: number;
  /** The length of the substring. */
  length: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const substringSchema: Schema<Substring> = s.object<Substring>(
  {
    start: s.int(),
    length: s.int(),
  },
  { additionalProperties: s.json() },
);
