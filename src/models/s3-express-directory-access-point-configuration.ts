import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkOriginConfigurationSchema,
  type NetworkOriginConfiguration,
} from "./network-origin-configuration.js";

export type S3ExpressDirectoryAccessPointConfiguration = {
  /** The proposed access point policy for an Amazon S3 directory bucket access point. */
  accessPointPolicy?: string;
  /** Exactly one member is set. */
  networkOrigin?: NetworkOriginConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ExpressDirectoryAccessPointConfigurationSchema: Schema<S3ExpressDirectoryAccessPointConfiguration> =
  s.object<S3ExpressDirectoryAccessPointConfiguration>(
    {
      accessPointPolicy: s.optional(s.string()),
      networkOrigin: s.optional(s.lazy(() => networkOriginConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
