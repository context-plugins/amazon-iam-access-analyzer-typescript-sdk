import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateServiceLinkedAnalyzerResponse = {
  /**
   * The ARN of the service-linked analyzer that was created by the request. The analyzer name
   * follows the format _AccessAnalyzerFor{ServiceName}-{Id} where Id is a randomly generated
   * identifier.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createServiceLinkedAnalyzerResponseSchema: Schema<CreateServiceLinkedAnalyzerResponse> =
  s.object<CreateServiceLinkedAnalyzerResponse>(
    {
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
