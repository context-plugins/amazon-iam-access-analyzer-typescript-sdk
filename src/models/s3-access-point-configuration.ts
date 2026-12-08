import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkOriginConfigurationSchema,
  type NetworkOriginConfiguration,
} from "./network-origin-configuration.js";
import {
  s3PublicAccessBlockConfigurationSchema,
  type S3PublicAccessBlockConfiguration,
} from "./s3-public-access-block-configuration.js";

export type S3AccessPointConfiguration = {
  /** The access point or multi-region access point policy. */
  accessPointPolicy?: string;
  publicAccessBlock?: S3PublicAccessBlockConfiguration;
  /** Exactly one member is set. */
  networkOrigin?: NetworkOriginConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3AccessPointConfigurationSchema: Schema<S3AccessPointConfiguration> =
  s.object<S3AccessPointConfiguration>(
    {
      accessPointPolicy: s.optional(s.string()),
      publicAccessBlock: s.optional(s.lazy(() => s3PublicAccessBlockConfigurationSchema)),
      networkOrigin: s.optional(s.lazy(() => networkOriginConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
