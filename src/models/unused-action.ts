import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnusedAction = {
  /** The action for which the unused access finding was generated. */
  action: string;
  /** The time at which the action was last accessed. */
  lastAccessed?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unusedActionSchema: Schema<UnusedAction> = s.object<UnusedAction>(
  {
    action: s.string(),
    lastAccessed: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
