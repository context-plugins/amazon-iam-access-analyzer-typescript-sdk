import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSummaryV2Schema, type FindingSummaryV2 } from "./finding-summary-v2.js";

export type ListFindingsV2Response = {
  /**
   * A list of findings retrieved from the analyzer that match the filter criteria specified, if
   * any.
   */
  findings: FindingSummaryV2[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsV2ResponseSchema: Schema<ListFindingsV2Response> = s.object<ListFindingsV2Response>(
  {
    findings: s.array(s.lazy(() => findingSummaryV2Schema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
