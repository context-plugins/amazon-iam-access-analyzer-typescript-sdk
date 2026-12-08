import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPreviewSchema, type AccessPreview } from "./access-preview.js";

export type GetAccessPreviewResponse = {
  accessPreview: AccessPreview;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessPreviewResponseSchema: Schema<GetAccessPreviewResponse> =
  s.object<GetAccessPreviewResponse>(
    {
      accessPreview: accessPreviewSchema,
    },
    { additionalProperties: s.json() },
  );
