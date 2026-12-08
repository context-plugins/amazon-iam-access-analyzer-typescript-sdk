import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3AccessPointConfigurationSchema,
  type S3AccessPointConfiguration,
} from "./s3-access-point-configuration.js";
import {
  s3BucketAclGrantConfigurationSchema,
  type S3BucketAclGrantConfiguration,
} from "./s3-bucket-acl-grant-configuration.js";
import {
  s3PublicAccessBlockConfigurationSchema,
  type S3PublicAccessBlockConfiguration,
} from "./s3-public-access-block-configuration.js";

export type S3BucketConfiguration = {
  /** The proposed bucket policy for the Amazon S3 bucket. */
  bucketPolicy?: string;
  /**
   * The proposed list of ACL grants for the Amazon S3 bucket. You can propose up to 100 ACL grants
   * per bucket. If the proposed grant configuration is for an existing bucket, the access preview
   * uses the proposed list of grant configurations in place of the existing grants. Otherwise, the
   * access preview uses the existing grants for the bucket.
   */
  bucketAclGrants?: S3BucketAclGrantConfiguration[];
  bucketPublicAccessBlock?: S3PublicAccessBlockConfiguration;
  /**
   * The configuration of Amazon S3 access points or multi-region access points for the bucket. You
   * can propose up to 10 new access points per bucket.
   */
  accessPoints?: Record<string, S3AccessPointConfiguration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketConfigurationSchema: Schema<S3BucketConfiguration> = s.object<S3BucketConfiguration>(
  {
    bucketPolicy: s.optional(s.string()),
    bucketAclGrants: s.optional(s.array(s.lazy(() => s3BucketAclGrantConfigurationSchema))),
    bucketPublicAccessBlock: s.optional(s.lazy(() => s3PublicAccessBlockConfigurationSchema)),
    accessPoints: s.optional(
      s.record(
        s.string(),
        s.lazy(() => s3AccessPointConfigurationSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
