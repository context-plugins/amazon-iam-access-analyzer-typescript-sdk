import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedIamUserAccessKeyDetails = {
  /** The ID of the access key for which the unused access finding was generated. */
  accessKeyId: string;
  /** The time at which the access key was last accessed. */
  lastAccessed?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedIamUserAccessKeyDetailsSchema: Schema<UnusedIamUserAccessKeyDetails> =
  s.object<UnusedIamUserAccessKeyDetails>(
    {
      accessKeyId: s.string(),
      lastAccessed: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
