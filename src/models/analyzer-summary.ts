import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzerConfigurationSchema, type AnalyzerConfiguration } from "./analyzer-configuration.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type AnalyzerSummary = {
  /** The ARN of the analyzer. */
  arn: string;
  /** The name of the analyzer. */
  name: string;
  /** The type represents the zone of trust or scope for the analyzer. */
  type: string;
  /** A timestamp for the time at which the analyzer was created. */
  createdAt: Date;
  /** The resource that was most recently analyzed by the analyzer. */
  lastResourceAnalyzed?: string;
  /** The time at which the most recently analyzed resource was analyzed. */
  lastResourceAnalyzedAt?: Date;
  /**
   * An array of key-value pairs applied to the analyzer. The key-value pairs consist of the set of
   * Unicode letters, digits, whitespace, _, ., /, =, +, and -. The tag key is a value that is 1 to
   * 128 characters in length and cannot be prefixed with aws:. The tag value is a value that is 0
   * to 256 characters in length.
   */
  tags?: Record<string, string>;
  /**
   * The status of the analyzer. An Active analyzer successfully monitors supported resources and
   * generates new findings. The analyzer is Disabled when a user action, such as removing trusted
   * access for Identity and Access Management Access Analyzer from Organizations, causes the
   * analyzer to stop generating new findings. The status is Creating when the analyzer creation is
   * in progress and Failed when the analyzer creation has failed.
   */
  status: string;
  statusReason?: StatusReason;
  /** Exactly one member is set. */
  configuration?: AnalyzerConfiguration;
  /**
   * The service principal that manages this analyzer (for example, securityhubv2.amazonaws.com).
   * This field is only present for service-linked analyzers and is not included for
   * customer-managed analyzers.
   */
  managedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzerSummarySchema: Schema<AnalyzerSummary> = s.object<AnalyzerSummary>(
  {
    arn: s.string(),
    name: s.string(),
    type: s.string(),
    createdAt: s.dateTime(),
    lastResourceAnalyzed: s.optional(s.string()),
    lastResourceAnalyzedAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    status: s.string(),
    statusReason: s.optional(s.lazy(() => statusReasonSchema)),
    configuration: s.optional(s.lazy(() => analyzerConfigurationSchema)),
    managedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
