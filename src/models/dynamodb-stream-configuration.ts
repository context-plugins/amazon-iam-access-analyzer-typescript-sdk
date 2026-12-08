import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynamodbStreamConfiguration = {
  /** The proposed resource policy defining who can access or manage the DynamoDB stream. */
  streamPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamodbStreamConfigurationSchema: Schema<DynamodbStreamConfiguration> =
  s.object<DynamodbStreamConfiguration>(
    {
      streamPolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
