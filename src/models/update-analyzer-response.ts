import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerConfigurationSchema, type AnalyzerConfiguration } from "./analyzer-configuration.js";

export type UpdateAnalyzerResponse = {
  /** Exactly one member is set. */
  configuration?: AnalyzerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnalyzerResponseSchema: Schema<UpdateAnalyzerResponse> = s.object<UpdateAnalyzerResponse>(
  {
    configuration: s.optional(s.lazy(() => analyzerConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
