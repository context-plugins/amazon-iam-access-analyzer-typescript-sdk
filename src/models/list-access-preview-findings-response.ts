import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPreviewFindingSchema, type AccessPreviewFinding } from "./access-preview-finding.js";

export type ListAccessPreviewFindingsResponse = {
  /** A list of access preview findings that match the specified filter criteria. */
  findings: AccessPreviewFinding[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessPreviewFindingsResponseSchema: Schema<ListAccessPreviewFindingsResponse> =
  s.object<ListAccessPreviewFindingsResponse>(
    {
      findings: s.array(s.lazy(() => accessPreviewFindingSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
