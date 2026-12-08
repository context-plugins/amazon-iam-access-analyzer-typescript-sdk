import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedIamUserPasswordDetails = {
  /** The time at which the password was last accessed. */
  lastAccessed?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedIamUserPasswordDetailsSchema: Schema<UnusedIamUserPasswordDetails> =
  s.object<UnusedIamUserPasswordDetails>(
    {
      lastAccessed: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
