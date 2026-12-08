import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type RdsDbSnapshotAttributeValue = {
  /**
   * The Amazon Web Services account IDs that have access to the manual Amazon RDS DB snapshot. If
   * the value all is specified, then the Amazon RDS DB snapshot is public and can be copied or
   * restored by all Amazon Web Services accounts. If the configuration is for an existing Amazon
   * RDS DB snapshot and you do not specify the accountIds in RdsDbSnapshotAttributeValue, then the
   * access preview uses the existing shared accountIds for the snapshot. If the access preview is
   * for a new resource and you do not specify the specify the accountIds in
   * RdsDbSnapshotAttributeValue, then the access preview consider
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbSnapshotAttributeValueSchema: Schema<RdsDbSnapshotAttributeValue> =
  s.object<RdsDbSnapshotAttributeValue>(
    {
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
