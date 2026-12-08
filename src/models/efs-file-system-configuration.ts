import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EfsFileSystemConfiguration = {
  /**
   * The JSON policy definition to apply to the Amazon EFS file system. For more information on the
   * elements that make up a file system policy, see Amazon EFS Resource-based policies.
   */
  fileSystemPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efsFileSystemConfigurationSchema: Schema<EfsFileSystemConfiguration> =
  s.object<EfsFileSystemConfiguration>(
    {
      fileSystemPolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
