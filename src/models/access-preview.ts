import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessPreviewStatusReasonSchema,
  type AccessPreviewStatusReason,
} from "./access-preview-status-reason.js";
import { configurationSchema, type Configuration } from "./configuration.js";

export type AccessPreview = {
  /** The unique ID for the access preview. */
  id: string;
  /** The ARN of the analyzer used to generate the access preview. */
  analyzerArn: string;
  /** A map of resource ARNs for the proposed resource configuration. */
  configurations: Record<string, Configuration>;
  /** The time at which the access preview was created. */
  createdAt: Date;
  /**
   * The status of the access preview. Creating - The access preview creation is in progress.
   * Completed - The access preview is complete. You can preview findings for external access to the
   * resource. Failed - The access preview creation has failed.
   */
  status: string;
  statusReason?: AccessPreviewStatusReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewSchema: Schema<AccessPreview> = s.object<AccessPreview>(
  {
    id: s.string(),
    analyzerArn: s.string(),
    configurations: s.record(
      s.string(),
      s.lazy(() => configurationSchema),
    ),
    createdAt: s.dateTime(),
    status: s.string(),
    statusReason: s.optional(s.lazy(() => accessPreviewStatusReasonSchema)),
  },
  { additionalProperties: s.json() },
);
