import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsGrantConstraints = {
  /**
   * A list of key-value pairs that must match the encryption context in the cryptographic operation
   * request. The grant allows the operation only when the encryption context in the request is the
   * same as the encryption context specified in this constraint.
   */
  encryptionContextEquals?: Record<string, string>;
  /**
   * A list of key-value pairs that must be included in the encryption context of the cryptographic
   * operation request. The grant allows the cryptographic operation only when the encryption
   * context in the request includes the key-value pairs specified in this constraint, although it
   * can include additional key-value pairs.
   */
  encryptionContextSubset?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsGrantConstraintsSchema: Schema<KmsGrantConstraints> = s.object<KmsGrantConstraints>(
  {
    encryptionContextEquals: s.optional(s.record(s.string(), s.string())),
    encryptionContextSubset: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
