import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynamodbTableConfiguration = {
  /** The proposed resource policy defining who can access or manage the DynamoDB table. */
  tablePolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamodbTableConfigurationSchema: Schema<DynamodbTableConfiguration> =
  s.object<DynamodbTableConfiguration>(
    {
      tablePolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
