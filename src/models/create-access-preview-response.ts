import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccessPreviewResponse = {
  /** The unique ID for the access preview. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessPreviewResponseSchema: Schema<CreateAccessPreviewResponse> =
  s.object<CreateAccessPreviewResponse>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
