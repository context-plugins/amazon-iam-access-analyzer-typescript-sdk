import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusReason = {
  /** The reason code for the current status of the analyzer. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusReasonSchema: Schema<StatusReason> = s.object<StatusReason>(
  {
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
