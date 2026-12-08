import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamodbStreamConfigurationSchema,
  type DynamodbStreamConfiguration,
} from "./dynamodb-stream-configuration.js";
import {
  dynamodbTableConfigurationSchema,
  type DynamodbTableConfiguration,
} from "./dynamodb-table-configuration.js";
import {
  ebsSnapshotConfigurationSchema,
  type EbsSnapshotConfiguration,
} from "./ebs-snapshot-configuration.js";
import {
  ecrRepositoryConfigurationSchema,
  type EcrRepositoryConfiguration,
} from "./ecr-repository-configuration.js";
import {
  efsFileSystemConfigurationSchema,
  type EfsFileSystemConfiguration,
} from "./efs-file-system-configuration.js";
import { iamRoleConfigurationSchema, type IamRoleConfiguration } from "./iam-role-configuration.js";
import { kmsKeyConfigurationSchema, type KmsKeyConfiguration } from "./kms-key-configuration.js";
import {
  rdsDbClusterSnapshotConfigurationSchema,
  type RdsDbClusterSnapshotConfiguration,
} from "./rds-db-cluster-snapshot-configuration.js";
import {
  rdsDbSnapshotConfigurationSchema,
  type RdsDbSnapshotConfiguration,
} from "./rds-db-snapshot-configuration.js";
import { s3BucketConfigurationSchema, type S3BucketConfiguration } from "./s3-bucket-configuration.js";
import {
  s3ExpressDirectoryBucketConfigurationSchema,
  type S3ExpressDirectoryBucketConfiguration,
} from "./s3-express-directory-bucket-configuration.js";
import {
  secretsManagerSecretConfigurationSchema,
  type SecretsManagerSecretConfiguration,
} from "./secrets-manager-secret-configuration.js";
import { snsTopicConfigurationSchema, type SnsTopicConfiguration } from "./sns-topic-configuration.js";
import { sqsQueueConfigurationSchema, type SqsQueueConfiguration } from "./sqs-queue-configuration.js";

/** Exactly one member is set. */
export type Configuration = {
  ebsSnapshot?: EbsSnapshotConfiguration;
  ecrRepository?: EcrRepositoryConfiguration;
  iamRole?: IamRoleConfiguration;
  efsFileSystem?: EfsFileSystemConfiguration;
  kmsKey?: KmsKeyConfiguration;
  rdsDbClusterSnapshot?: RdsDbClusterSnapshotConfiguration;
  rdsDbSnapshot?: RdsDbSnapshotConfiguration;
  secretsManagerSecret?: SecretsManagerSecretConfiguration;
  s3Bucket?: S3BucketConfiguration;
  snsTopic?: SnsTopicConfiguration;
  sqsQueue?: SqsQueueConfiguration;
  s3ExpressDirectoryBucket?: S3ExpressDirectoryBucketConfiguration;
  dynamodbStream?: DynamodbStreamConfiguration;
  dynamodbTable?: DynamodbTableConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationSchema: Schema<Configuration> = s.object<Configuration>(
  {
    ebsSnapshot: s.optional(s.lazy(() => ebsSnapshotConfigurationSchema)),
    ecrRepository: s.optional(s.lazy(() => ecrRepositoryConfigurationSchema)),
    iamRole: s.optional(s.lazy(() => iamRoleConfigurationSchema)),
    efsFileSystem: s.optional(s.lazy(() => efsFileSystemConfigurationSchema)),
    kmsKey: s.optional(s.lazy(() => kmsKeyConfigurationSchema)),
    rdsDbClusterSnapshot: s.optional(s.lazy(() => rdsDbClusterSnapshotConfigurationSchema)),
    rdsDbSnapshot: s.optional(s.lazy(() => rdsDbSnapshotConfigurationSchema)),
    secretsManagerSecret: s.optional(s.lazy(() => secretsManagerSecretConfigurationSchema)),
    s3Bucket: s.optional(s.lazy(() => s3BucketConfigurationSchema)),
    snsTopic: s.optional(s.lazy(() => snsTopicConfigurationSchema)),
    sqsQueue: s.optional(s.lazy(() => sqsQueueConfigurationSchema)),
    s3ExpressDirectoryBucket: s.optional(s.lazy(() => s3ExpressDirectoryBucketConfigurationSchema)),
    dynamodbStream: s.optional(s.lazy(() => dynamodbStreamConfigurationSchema)),
    dynamodbTable: s.optional(s.lazy(() => dynamodbTableConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
