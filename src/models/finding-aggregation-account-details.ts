import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingAggregationAccountDetails = {
  /**
   * The ID of the Amazon Web Services account for which unused access finding details are provided.
   */
  account?: string;
  /** The number of active unused access findings for the specified Amazon Web Services account. */
  numberOfActiveFindings?: number;
  /**
   * Provides the number of active findings for each type of unused access for the specified Amazon
   * Web Services account.
   */
  details?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingAggregationAccountDetailsSchema: Schema<FindingAggregationAccountDetails> =
  s.object<FindingAggregationAccountDetails>(
    {
      account: s.optional(s.string()),
      numberOfActiveFindings: s.optional(s.int()),
      details: s.optional(s.record(s.string(), s.int())),
    },
    { additionalProperties: s.json() },
  );
