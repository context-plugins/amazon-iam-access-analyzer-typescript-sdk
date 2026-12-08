import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfiguration = {
  /**
   * If this field is specified, this access point will only allow connections from the specified
   * VPC ID.
   */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationSchema: Schema<VpcConfiguration> = s.object<VpcConfiguration>(
  {
    vpcId: s.string(),
  },
  { additionalProperties: s.json() },
);
