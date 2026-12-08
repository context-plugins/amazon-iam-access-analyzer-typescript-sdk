import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationExceptionField = {
  /** The name of the validation exception. */
  name: string;
  /** A message about the validation exception. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionFieldSchema: Schema<ValidationExceptionField> =
  s.object<ValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
