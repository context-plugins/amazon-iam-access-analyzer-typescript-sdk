import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unusedActionSchema, type UnusedAction } from "./unused-action.js";

export type UnusedPermissionDetails = {
  /** A list of unused actions for which the unused access finding was generated. */
  actions?: UnusedAction[];
  /** The namespace of the Amazon Web Services service that contains the unused actions. */
  serviceNamespace: string;
  /** The time at which the permission was last accessed. */
  lastAccessed?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedPermissionDetailsSchema: Schema<UnusedPermissionDetails> =
  s.object<UnusedPermissionDetails>(
    {
      actions: s.optional(s.array(s.lazy(() => unusedActionSchema))),
      serviceNamespace: s.string(),
      lastAccessed: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
