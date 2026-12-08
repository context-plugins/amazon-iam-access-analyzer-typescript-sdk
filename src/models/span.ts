import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSchema, type Position } from "./position.js";

export type Span = {
  start: Position;
  end: Position;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spanSchema: Schema<Span> = s.object<Span>(
  {
    start: positionSchema,
    end: positionSchema,
  },
  { additionalProperties: s.json() },
);
