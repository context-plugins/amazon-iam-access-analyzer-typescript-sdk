import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrRepositoryConfiguration = {
  /**
   * The JSON repository policy text to apply to the Amazon ECR repository. For more information,
   * see Private repository policy examples in the Amazon ECR User Guide.
   */
  repositoryPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrRepositoryConfigurationSchema: Schema<EcrRepositoryConfiguration> =
  s.object<EcrRepositoryConfiguration>(
    {
      repositoryPolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
