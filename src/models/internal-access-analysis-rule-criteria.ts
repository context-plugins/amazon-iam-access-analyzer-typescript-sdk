import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalAccessAnalysisRuleCriteria = {
  /**
   * A list of Amazon Web Services account IDs to apply to the internal access analysis rule
   * criteria. Account IDs can only be applied to the analysis rule criteria for organization-level
   * analyzers.
   */
  accountIds?: string[];
  /**
   * A list of resource types to apply to the internal access analysis rule criteria. The analyzer
   * will only generate findings for resources of these types. These resource types are currently
   * supported for internal access analyzers: AWS::S3::Bucket AWS::RDS::DBSnapshot
   * AWS::RDS::DBClusterSnapshot AWS::S3Express::DirectoryBucket AWS::DynamoDB::Table
   * AWS::DynamoDB::Stream
   */
  resourceTypes?: string[];
  /**
   * A list of resource ARNs to apply to the internal access analysis rule criteria. The analyzer
   * will only generate findings for resources that match these ARNs.
   */
  resourceArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalAccessAnalysisRuleCriteriaSchema: Schema<InternalAccessAnalysisRuleCriteria> =
  s.object<InternalAccessAnalysisRuleCriteria>(
    {
      accountIds: s.optional(s.array(s.string())),
      resourceTypes: s.optional(s.array(s.string())),
      resourceArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
