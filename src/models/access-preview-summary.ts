import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessPreviewStatusReasonSchema,
  type AccessPreviewStatusReason,
} from "./access-preview-status-reason.js";

export type AccessPreviewSummary = {
  /** The unique ID for the access preview. */
  id: string;
  /** The ARN of the analyzer used to generate the access preview. */
  analyzerArn: string;
  /** The time at which the access preview was created. */
  createdAt: Date;
  /**
   * The status of the access preview. Creating - The access preview creation is in progress.
   * Completed - The access preview is complete and previews the findings for external access to the
   * resource. Failed - The access preview creation has failed.
   */
  status: string;
  statusReason?: AccessPreviewStatusReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewSummarySchema: Schema<AccessPreviewSummary> = s.object<AccessPreviewSummary>(
  {
    id: s.string(),
    analyzerArn: s.string(),
    createdAt: s.dateTime(),
    status: s.string(),
    statusReason: s.optional(s.lazy(() => accessPreviewStatusReasonSchema)),
  },
  { additionalProperties: s.json() },
);
