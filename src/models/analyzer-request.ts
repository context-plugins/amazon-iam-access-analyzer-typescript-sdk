import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerConfigurationSchema, type AnalyzerConfiguration } from "./analyzer-configuration.js";
import { inlineArchiveRuleSchema, type InlineArchiveRule } from "./inline-archive-rule.js";

export type AnalyzerRequest = {
  /** The name of the analyzer to create. */
  analyzerName: string;
  /**
   * The type of analyzer to create. You can create only one analyzer per account per Region. You
   * can create up to 5 analyzers per organization per Region.
   */
  type: string;
  /**
   * Specifies the archive rules to add for the analyzer. Archive rules automatically archive
   * findings that meet the criteria you define for the rule.
   */
  archiveRules?: InlineArchiveRule[];
  /**
   * An array of key-value pairs to apply to the analyzer. You can use the set of Unicode letters,
   * digits, whitespace, _, ., /, =, +, and -. For the tag key, you can specify a value that is 1 to
   * 128 characters in length and cannot be prefixed with aws:. For the tag value, you can specify a
   * value that is 0 to 256 characters in length.
   */
  tags?: Record<string, string>;
  /** A client token. */
  clientToken?: string;
  /** Exactly one member is set. */
  configuration?: AnalyzerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerRequestSchema: Schema<AnalyzerRequest> = s.object<AnalyzerRequest>(
  {
    analyzerName: s.string(),
    type: s.string(),
    archiveRules: s.optional(s.array(s.lazy(() => inlineArchiveRuleSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => analyzerConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
