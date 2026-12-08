import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSummarySchema, type FindingSummary } from "./finding-summary.js";

export type ListFindingsResponse = {
  /**
   * A list of findings retrieved from the analyzer that match the filter criteria specified, if
   * any.
   */
  findings: FindingSummary[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsResponseSchema: Schema<ListFindingsResponse> = s.object<ListFindingsResponse>(
  {
    findings: s.array(s.lazy(() => findingSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
