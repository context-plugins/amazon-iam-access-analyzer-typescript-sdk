import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSchema, type Finding } from "./finding.js";

export type GetFindingResponse = {
  finding?: Finding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingResponseSchema: Schema<GetFindingResponse> = s.object<GetFindingResponse>(
  {
    finding: s.optional(s.lazy(() => findingSchema)),
  },
  { additionalProperties: s.json() },
);
