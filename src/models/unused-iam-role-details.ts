import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedIamRoleDetails = {
  /** The time at which the role was last accessed. */
  lastAccessed?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedIamRoleDetailsSchema: Schema<UnusedIamRoleDetails> = s.object<UnusedIamRoleDetails>(
  {
    lastAccessed: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
