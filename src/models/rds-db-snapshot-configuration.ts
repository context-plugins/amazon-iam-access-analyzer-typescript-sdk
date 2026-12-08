import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDbSnapshotAttributeValueSchema,
  type RdsDbSnapshotAttributeValue,
} from "./rds-db-snapshot-attribute-value.js";

export type RdsDbSnapshotConfiguration = {
  /**
   * The names and values of manual DB snapshot attributes. Manual DB snapshot attributes are used
   * to authorize other Amazon Web Services accounts to restore a manual DB snapshot. The only valid
   * value for attributeName for the attribute map is restore.
   */
  attributes?: Record<string, RdsDbSnapshotAttributeValue>;
  /**
   * The KMS key identifier for an encrypted Amazon RDS DB snapshot. The KMS key identifier is the
   * key ARN, key ID, alias ARN, or alias name for the KMS key. If the configuration is for an
   * existing Amazon RDS DB snapshot and you do not specify the kmsKeyId, or you specify an empty
   * string, then the access preview uses the existing kmsKeyId of the snapshot. If the access
   * preview is for a new resource and you do not specify the specify the kmsKeyId, then the access
   * preview considers the snapshot as unencrypted.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbSnapshotConfigurationSchema: Schema<RdsDbSnapshotConfiguration> =
  s.object<RdsDbSnapshotConfiguration>(
    {
      attributes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => rdsDbSnapshotAttributeValueSchema),
        ),
      ),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
