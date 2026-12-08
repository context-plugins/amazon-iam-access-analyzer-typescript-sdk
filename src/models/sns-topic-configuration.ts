import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnsTopicConfiguration = {
  /**
   * The JSON policy text that defines who can access an Amazon SNS topic. For more information, see
   * Example cases for Amazon SNS access control in the Amazon SNS Developer Guide.
   */
  topicPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snsTopicConfigurationSchema: Schema<SnsTopicConfiguration> = s.object<SnsTopicConfiguration>(
  {
    topicPolicy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
