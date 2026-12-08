import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerSecretConfiguration = {
  /** The proposed ARN, key ID, or alias of the KMS key. */
  kmsKeyId?: string;
  /** The proposed resource policy defining who can access or manage the secret. */
  secretPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerSecretConfigurationSchema: Schema<SecretsManagerSecretConfiguration> =
  s.object<SecretsManagerSecretConfiguration>(
    {
      kmsKeyId: s.optional(s.string()),
      secretPolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
