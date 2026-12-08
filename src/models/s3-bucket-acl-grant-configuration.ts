import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aclGranteeSchema, type AclGrantee } from "./acl-grantee.js";

export type S3BucketAclGrantConfiguration = {
  /** The permissions being granted. */
  permission: string;
  /** Exactly one member is set. */
  grantee: AclGrantee;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketAclGrantConfigurationSchema: Schema<S3BucketAclGrantConfiguration> =
  s.object<S3BucketAclGrantConfiguration>(
    {
      permission: s.string(),
      grantee: aclGranteeSchema,
    },
    { additionalProperties: s.json() },
  );
