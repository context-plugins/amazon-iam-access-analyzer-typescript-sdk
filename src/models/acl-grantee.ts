import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AclGrantee = {
  /** The value specified is the canonical user ID of an Amazon Web Services account. */
  id?: string;
  /** Used for granting permissions to a predefined group. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aclGranteeSchema: Schema<AclGrantee> = s.object<AclGrantee>(
  {
    id: s.optional(s.string()),
    uri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
