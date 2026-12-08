import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathElementSchema, type PathElement } from "./path-element.js";
import { spanSchema, type Span } from "./span.js";

export type Location = {
  /** A path in a policy, represented as a sequence of path elements. */
  path: PathElement[];
  span: Span;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    path: s.array(s.lazy(() => pathElementSchema)),
    span: spanSchema,
  },
  { additionalProperties: s.json() },
);
