import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyzedResourceSchema, type AnalyzedResource } from "./analyzed-resource.js";

export type GetAnalyzedResourceResponse = {
  resource?: AnalyzedResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnalyzedResourceResponseSchema: Schema<GetAnalyzedResourceResponse> =
  s.object<GetAnalyzedResourceResponse>(
    {
      resource: s.optional(s.lazy(() => analyzedResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
