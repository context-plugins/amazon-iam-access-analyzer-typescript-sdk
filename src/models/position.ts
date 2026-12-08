import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Position = {
  /** The line of the position, starting from 1. */
  line: number;
  /** The column of the position, starting from 0. */
  column: number;
  /** The offset within the policy that corresponds to the position, starting from 0. */
  offset: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSchema: Schema<Position> = s.object<Position>(
  {
    line: s.int(),
    column: s.int(),
    offset: s.int(),
  },
  { additionalProperties: s.json() },
);
