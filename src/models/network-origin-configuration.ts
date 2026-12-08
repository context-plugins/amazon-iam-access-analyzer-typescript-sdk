import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

/** Exactly one member is set. */
export type NetworkOriginConfiguration = {
  vpcConfiguration?: VpcConfiguration;
  internetConfiguration?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkOriginConfigurationSchema: Schema<NetworkOriginConfiguration> =
  s.object<NetworkOriginConfiguration>(
    {
      vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
      internetConfiguration: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
