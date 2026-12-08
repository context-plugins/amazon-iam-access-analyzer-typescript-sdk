import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidParameterExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidParameterExceptionErrorSchema: Schema<InvalidParameterExceptionError> =
  s.object<InvalidParameterExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
