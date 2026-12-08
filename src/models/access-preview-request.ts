import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";

export type AccessPreviewRequest = {
  /**
   * The ARN of the account analyzer used to generate the access preview. You can only create an
   * access preview for analyzers with an Account type and Active status.
   */
  analyzerArn: string;
  /**
   * Access control configuration for your resource that is used to generate the access preview. The
   * access preview includes findings for external access allowed to the resource with the proposed
   * access control configuration. The configuration must contain exactly one element.
   */
  configurations: Record<string, Configuration>;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPreviewRequestSchema: Schema<AccessPreviewRequest> = s.object<AccessPreviewRequest>(
  {
    analyzerArn: s.string(),
    configurations: s.record(
      s.string(),
      s.lazy(() => configurationSchema),
    ),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
