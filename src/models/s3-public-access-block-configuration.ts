import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3PublicAccessBlockConfiguration = {
  /**
   * Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this
   * bucket.
   */
  ignorePublicAcls: boolean;
  /** Specifies whether Amazon S3 should restrict public bucket policies for this bucket. */
  restrictPublicBuckets: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3PublicAccessBlockConfigurationSchema: Schema<S3PublicAccessBlockConfiguration> =
  s.object<S3PublicAccessBlockConfiguration>(
    {
      ignorePublicAcls: s.boolean(),
      restrictPublicBuckets: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
