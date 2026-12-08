import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDbClusterSnapshotAttributeValueSchema,
  type RdsDbClusterSnapshotAttributeValue,
} from "./rds-db-cluster-snapshot-attribute-value.js";

export type RdsDbClusterSnapshotConfiguration = {
  /**
   * The names and values of manual DB cluster snapshot attributes. Manual DB cluster snapshot
   * attributes are used to authorize other Amazon Web Services accounts to restore a manual DB
   * cluster snapshot. The only valid value for AttributeName for the attribute map is restore
   */
  attributes?: Record<string, RdsDbClusterSnapshotAttributeValue>;
  /**
   * The KMS key identifier for an encrypted Amazon RDS DB cluster snapshot. The KMS key identifier
   * is the key ARN, key ID, alias ARN, or alias name for the KMS key. If the configuration is for
   * an existing Amazon RDS DB cluster snapshot and you do not specify the kmsKeyId, or you specify
   * an empty string, then the access preview uses the existing kmsKeyId of the snapshot. If the
   * access preview is for a new resource and you do not specify the specify the kmsKeyId, then the
   * access preview considers the snapshot as unencrypted.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbClusterSnapshotConfigurationSchema: Schema<RdsDbClusterSnapshotConfiguration> =
  s.object<RdsDbClusterSnapshotConfiguration>(
    {
      attributes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => rdsDbClusterSnapshotAttributeValueSchema),
        ),
      ),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
