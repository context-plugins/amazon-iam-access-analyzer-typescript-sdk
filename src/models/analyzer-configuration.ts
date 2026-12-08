import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internalAccessConfigurationSchema,
  type InternalAccessConfiguration,
} from "./internal-access-configuration.js";
import {
  unusedAccessConfigurationSchema,
  type UnusedAccessConfiguration,
} from "./unused-access-configuration.js";

/** Exactly one member is set. */
export type AnalyzerConfiguration = {
  unusedAccess?: UnusedAccessConfiguration;
  internalAccess?: InternalAccessConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerConfigurationSchema: Schema<AnalyzerConfiguration> = s.object<AnalyzerConfiguration>(
  {
    unusedAccess: s.optional(s.lazy(() => unusedAccessConfigurationSchema)),
    internalAccess: s.optional(s.lazy(() => internalAccessConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
