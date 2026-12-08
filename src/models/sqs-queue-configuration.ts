import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SqsQueueConfiguration = {
  /** The proposed resource policy for the Amazon SQS queue. */
  queuePolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqsQueueConfigurationSchema: Schema<SqsQueueConfiguration> = s.object<SqsQueueConfiguration>(
  {
    queuePolicy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
