import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsGrantConstraintsSchema, type KmsGrantConstraints } from "./kms-grant-constraints.js";

export type KmsGrantConfiguration = {
  /** A list of operations that the grant permits. */
  operations: string[];
  /** The principal that is given permission to perform the operations that the grant permits. */
  granteePrincipal: string;
  /** The principal that is given permission to retire the grant by using RetireGrant operation. */
  retiringPrincipal?: string;
  constraints?: KmsGrantConstraints;
  /**
   * The Amazon Web Services account under which the grant was issued. The account is used to
   * propose KMS grants issued by accounts other than the owner of the key.
   */
  issuingAccount: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsGrantConfigurationSchema: Schema<KmsGrantConfiguration> = s.object<KmsGrantConfiguration>(
  {
    operations: s.array(s.string()),
    granteePrincipal: s.string(),
    retiringPrincipal: s.optional(s.string()),
    constraints: s.optional(s.lazy(() => kmsGrantConstraintsSchema)),
    issuingAccount: s.string(),
  },
  { additionalProperties: s.json() },
);
