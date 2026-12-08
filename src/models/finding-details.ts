import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalAccessDetailsSchema, type ExternalAccessDetails } from "./external-access-details.js";
import { internalAccessDetailsSchema, type InternalAccessDetails } from "./internal-access-details.js";
import { unusedIamRoleDetailsSchema, type UnusedIamRoleDetails } from "./unused-iam-role-details.js";
import {
  unusedIamUserAccessKeyDetailsSchema,
  type UnusedIamUserAccessKeyDetails,
} from "./unused-iam-user-access-key-details.js";
import {
  unusedIamUserPasswordDetailsSchema,
  type UnusedIamUserPasswordDetails,
} from "./unused-iam-user-password-details.js";
import { unusedPermissionDetailsSchema, type UnusedPermissionDetails } from "./unused-permission-details.js";

/** Exactly one member is set. */
export type FindingDetails = {
  internalAccessDetails?: InternalAccessDetails;
  externalAccessDetails?: ExternalAccessDetails;
  unusedPermissionDetails?: UnusedPermissionDetails;
  unusedIamUserAccessKeyDetails?: UnusedIamUserAccessKeyDetails;
  unusedIamRoleDetails?: UnusedIamRoleDetails;
  unusedIamUserPasswordDetails?: UnusedIamUserPasswordDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingDetailsSchema: Schema<FindingDetails> = s.object<FindingDetails>(
  {
    internalAccessDetails: s.optional(s.lazy(() => internalAccessDetailsSchema)),
    externalAccessDetails: s.optional(s.lazy(() => externalAccessDetailsSchema)),
    unusedPermissionDetails: s.optional(s.lazy(() => unusedPermissionDetailsSchema)),
    unusedIamUserAccessKeyDetails: s.optional(s.lazy(() => unusedIamUserAccessKeyDetailsSchema)),
    unusedIamRoleDetails: s.optional(s.lazy(() => unusedIamRoleDetailsSchema)),
    unusedIamUserPasswordDetails: s.optional(s.lazy(() => unusedIamUserPasswordDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
