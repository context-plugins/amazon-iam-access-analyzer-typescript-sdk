import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessableEntityExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessableEntityExceptionErrorSchema: Schema<UnprocessableEntityExceptionError> =
  s.object<UnprocessableEntityExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
