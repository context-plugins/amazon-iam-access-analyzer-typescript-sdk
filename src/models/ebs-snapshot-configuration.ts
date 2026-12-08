import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsSnapshotConfiguration = {
  /**
   * The IDs of the Amazon Web Services accounts that have access to the Amazon EBS volume snapshot.
   * If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the
   * userIds, then the access preview uses the existing shared userIds for the snapshot. If the
   * access preview is for a new resource and you do not specify the userIds, then the access
   * preview considers the snapshot without any userIds. To propose deletion of existing shared
   * accountIds, you can specify an empty list for userIds.
   */
  userIds?: string[];
  /**
   * The groups that have access to the Amazon EBS volume snapshot. If the value all is specified,
   * then the Amazon EBS volume snapshot is public. If the configuration is for an existing Amazon
   * EBS volume snapshot and you do not specify the groups, then the access preview uses the
   * existing shared groups for the snapshot. If the access preview is for a new resource and you do
   * not specify the groups, then the access preview considers the snapshot without any groups. To
   * propose deletion of existing shared groups, you can specify an empty list for groups.
   */
  groups?: string[];
  /**
   * The KMS key identifier for an encrypted Amazon EBS volume snapshot. The KMS key identifier is
   * the key ARN, key ID, alias ARN, or alias name for the KMS key. If the configuration is for an
   * existing Amazon EBS volume snapshot and you do not specify the kmsKeyId, or you specify an
   * empty string, then the access preview uses the existing kmsKeyId of the snapshot. If the access
   * preview is for a new resource and you do not specify the kmsKeyId, the access preview considers
   * the snapshot as unencrypted.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSnapshotConfigurationSchema: Schema<EbsSnapshotConfiguration> =
  s.object<EbsSnapshotConfiguration>(
    {
      userIds: s.optional(s.array(s.string())),
      groups: s.optional(s.array(s.string())),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
