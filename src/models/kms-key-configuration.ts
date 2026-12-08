import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsGrantConfigurationSchema, type KmsGrantConfiguration } from "./kms-grant-configuration.js";

export type KmsKeyConfiguration = {
  /**
   * Resource policy configuration for the KMS key. The only valid value for the name of the key
   * policy is default. For more information, see Default key policy.
   */
  keyPolicies?: Record<string, string>;
  /**
   * A list of proposed grant configurations for the KMS key. If the proposed grant configuration is
   * for an existing key, the access preview uses the proposed list of grant configurations in place
   * of the existing grants. Otherwise, the access preview uses the existing grants for the key.
   */
  grants?: KmsGrantConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsKeyConfigurationSchema: Schema<KmsKeyConfiguration> = s.object<KmsKeyConfiguration>(
  {
    keyPolicies: s.optional(s.record(s.string(), s.string())),
    grants: s.optional(s.array(s.lazy(() => kmsGrantConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
