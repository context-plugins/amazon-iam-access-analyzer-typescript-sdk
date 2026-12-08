import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3ExpressDirectoryAccessPointConfigurationSchema,
  type S3ExpressDirectoryAccessPointConfiguration,
} from "./s3-express-directory-access-point-configuration.js";

export type S3ExpressDirectoryBucketConfiguration = {
  /** The proposed bucket policy for the Amazon S3 directory bucket. */
  bucketPolicy?: string;
  /** The proposed access points for the Amazon S3 directory bucket. */
  accessPoints?: Record<string, S3ExpressDirectoryAccessPointConfiguration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ExpressDirectoryBucketConfigurationSchema: Schema<S3ExpressDirectoryBucketConfiguration> =
  s.object<S3ExpressDirectoryBucketConfiguration>(
    {
      bucketPolicy: s.optional(s.string()),
      accessPoints: s.optional(
        s.record(
          s.string(),
          s.lazy(() => s3ExpressDirectoryAccessPointConfigurationSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
