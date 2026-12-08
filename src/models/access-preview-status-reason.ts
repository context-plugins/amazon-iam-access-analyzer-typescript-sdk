import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessPreviewStatusReason = {
  /** The reason code for the current status of the access preview. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewStatusReasonSchema: Schema<AccessPreviewStatusReason> =
  s.object<AccessPreviewStatusReason>(
    {
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
