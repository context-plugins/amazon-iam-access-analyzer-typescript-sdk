import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamRoleConfiguration = {
  /** The proposed trust policy for the IAM role. */
  trustPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamRoleConfigurationSchema: Schema<IamRoleConfiguration> = s.object<IamRoleConfiguration>(
  {
    trustPolicy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
