import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Access = {
  /**
   * A list of actions for the access permissions. Any strings that can be used as an action in an
   * IAM policy can be used in the list of actions to check.
   */
  actions?: string[];
  /**
   * A list of resources for the access permissions. Any strings that can be used as an Amazon
   * Resource Name (ARN) in an IAM policy can be used in the list of resources to check. You can
   * only use a wildcard in the portion of the ARN that specifies the resource ID.
   */
  resources?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessSchema: Schema<Access> = s.object<Access>(
  {
    actions: s.optional(s.array(s.string())),
    resources: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
