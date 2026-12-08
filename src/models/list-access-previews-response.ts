import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPreviewSummarySchema, type AccessPreviewSummary } from "./access-preview-summary.js";

export type ListAccessPreviewsResponse = {
  /** A list of access previews retrieved for the analyzer. */
  accessPreviews: AccessPreviewSummary[];
  /** A token used for pagination of results returned. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessPreviewsResponseSchema: Schema<ListAccessPreviewsResponse> =
  s.object<ListAccessPreviewsResponse>(
    {
      accessPreviews: s.array(s.lazy(() => accessPreviewSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
