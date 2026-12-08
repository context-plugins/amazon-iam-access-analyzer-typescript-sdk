import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerConfigurationSchema, type AnalyzerConfiguration } from "./analyzer-configuration.js";
import { inlineArchiveRuleSchema, type InlineArchiveRule } from "./inline-archive-rule.js";

export type ServiceLinkedAnalyzerRequest = {
  /**
   * The type of analyzer to create. Valid values are ACCOUNT_UNUSED_ACCESS and
   * ORGANIZATION_UNUSED_ACCESS.
   */
  type: string;
  /**
   * Specifies the archive rules to add for the analyzer. Archive rules automatically archive
   * findings that meet the criteria you define for the rule.
   */
  archiveRules?: InlineArchiveRule[];
  /** A client token. */
  clientToken?: string;
  /** Exactly one member is set. */
  configuration?: AnalyzerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLinkedAnalyzerRequestSchema: Schema<ServiceLinkedAnalyzerRequest> =
  s.object<ServiceLinkedAnalyzerRequest>(
    {
      type: s.string(),
      archiveRules: s.optional(s.array(s.lazy(() => inlineArchiveRuleSchema))),
      clientToken: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => analyzerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
