import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArchiveRuleRequest = {
  /** The Amazon resource name (ARN) of the analyzer. */
  analyzerArn: string;
  /** The name of the rule to apply. */
  ruleName: string;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveRuleRequestSchema: Schema<ArchiveRuleRequest> = s.object<ArchiveRuleRequest>(
  {
    analyzerArn: s.string(),
    ruleName: s.string(),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
