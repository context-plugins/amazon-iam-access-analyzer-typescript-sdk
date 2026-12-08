export { AmazonIamAccessAnalyzerClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AccessPreviewApi } from "./resources/access-preview-api.js";
export { AnalyzedResourceApi } from "./resources/analyzed-resource-api.js";
export { Analyzer } from "./resources/analyzer.js";
export { ArchiveRule } from "./resources/archive-rule.js";
export { FindingApi } from "./resources/finding-api.js";
export { Operations } from "./resources/operations.js";
export { Policy } from "./resources/policy.js";
export { Resource } from "./resources/resource.js";
export { Tags } from "./resources/tags.js";

export { accessSchema, type Access } from "./models/access.js";
export { accessPreviewRequestSchema, type AccessPreviewRequest } from "./models/access-preview-request.js";
export {
  accessPreviewRequestListAccessPreviewFindingsSchema,
  type AccessPreviewRequestListAccessPreviewFindings,
} from "./models/access-preview-request-list-access-preview-findings.js";
export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { accessPreviewSchema, type AccessPreview } from "./models/access-preview.js";
export { accessPreviewFindingSchema, type AccessPreviewFinding } from "./models/access-preview-finding.js";
export {
  accessPreviewStatusReasonSchema,
  type AccessPreviewStatusReason,
} from "./models/access-preview-status-reason.js";
export { accessPreviewSummarySchema, type AccessPreviewSummary } from "./models/access-preview-summary.js";
export { aclGranteeSchema, type AclGrantee } from "./models/acl-grantee.js";
export { analysisRuleSchema, type AnalysisRule } from "./models/analysis-rule.js";
export { analysisRuleCriteriaSchema, type AnalysisRuleCriteria } from "./models/analysis-rule-criteria.js";
export {
  analyzedResourceRequestSchema,
  type AnalyzedResourceRequest,
} from "./models/analyzed-resource-request.js";
export { analyzedResourceSchema, type AnalyzedResource } from "./models/analyzed-resource.js";
export {
  analyzedResourceSummarySchema,
  type AnalyzedResourceSummary,
} from "./models/analyzed-resource-summary.js";
export {
  analyzerArchiveRuleRequestSchema,
  type AnalyzerArchiveRuleRequest,
} from "./models/analyzer-archive-rule-request.js";
export {
  analyzerArchiveRuleRequestUpdateArchiveRuleSchema,
  type AnalyzerArchiveRuleRequestUpdateArchiveRule,
} from "./models/analyzer-archive-rule-request-update-archive-rule.js";
export {
  analyzerFindingsStatisticsRequestSchema,
  type AnalyzerFindingsStatisticsRequest,
} from "./models/analyzer-findings-statistics-request.js";
export { analyzerRequestSchema, type AnalyzerRequest } from "./models/analyzer-request.js";
export { analyzerConfigurationSchema, type AnalyzerConfiguration } from "./models/analyzer-configuration.js";
export { analyzerSummarySchema, type AnalyzerSummary } from "./models/analyzer-summary.js";
export { archiveRuleRequestSchema, type ArchiveRuleRequest } from "./models/archive-rule-request.js";
export { archiveRuleSummarySchema, type ArchiveRuleSummary } from "./models/archive-rule-summary.js";
export {
  checkAccessNotGrantedResponseSchema,
  type CheckAccessNotGrantedResponse,
} from "./models/check-access-not-granted-response.js";
export {
  checkNoNewAccessResponseSchema,
  type CheckNoNewAccessResponse,
} from "./models/check-no-new-access-response.js";
export {
  checkNoPublicAccessResponseSchema,
  type CheckNoPublicAccessResponse,
} from "./models/check-no-public-access-response.js";
export { cloudTrailDetailsSchema, type CloudTrailDetails } from "./models/cloud-trail-details.js";
export { cloudTrailPropertiesSchema, type CloudTrailProperties } from "./models/cloud-trail-properties.js";
export { configurationSchema, type Configuration } from "./models/configuration.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createAccessPreviewResponseSchema,
  type CreateAccessPreviewResponse,
} from "./models/create-access-preview-response.js";
export {
  createAnalyzerResponseSchema,
  type CreateAnalyzerResponse,
} from "./models/create-analyzer-response.js";
export {
  createServiceLinkedAnalyzerResponseSchema,
  type CreateServiceLinkedAnalyzerResponse,
} from "./models/create-service-linked-analyzer-response.js";
export { criterionSchema, type Criterion } from "./models/criterion.js";
export {
  dynamodbStreamConfigurationSchema,
  type DynamodbStreamConfiguration,
} from "./models/dynamodb-stream-configuration.js";
export {
  dynamodbTableConfigurationSchema,
  type DynamodbTableConfiguration,
} from "./models/dynamodb-table-configuration.js";
export {
  ebsSnapshotConfigurationSchema,
  type EbsSnapshotConfiguration,
} from "./models/ebs-snapshot-configuration.js";
export {
  ecrRepositoryConfigurationSchema,
  type EcrRepositoryConfiguration,
} from "./models/ecr-repository-configuration.js";
export {
  efsFileSystemConfigurationSchema,
  type EfsFileSystemConfiguration,
} from "./models/efs-file-system-configuration.js";
export { externalAccessDetailsSchema, type ExternalAccessDetails } from "./models/external-access-details.js";
export {
  externalAccessFindingsStatisticsSchema,
  type ExternalAccessFindingsStatistics,
} from "./models/external-access-findings-statistics.js";
export { findingSchema, type Finding } from "./models/finding.js";
export { findingRequestSchema, type FindingRequest } from "./models/finding-request.js";
export {
  findingRequestUpdateFindingsSchema,
  type FindingRequestUpdateFindings,
} from "./models/finding-request-update-findings.js";
export {
  findingAggregationAccountDetailsSchema,
  type FindingAggregationAccountDetails,
} from "./models/finding-aggregation-account-details.js";
export { findingDetailsSchema, type FindingDetails } from "./models/finding-details.js";
export { findingSourceSchema, type FindingSource } from "./models/finding-source.js";
export { findingSourceDetailSchema, type FindingSourceDetail } from "./models/finding-source-detail.js";
export { findingSummarySchema, type FindingSummary } from "./models/finding-summary.js";
export { findingSummaryV2Schema, type FindingSummaryV2 } from "./models/finding-summary-v2.js";
export { findingsStatisticsSchema, type FindingsStatistics } from "./models/findings-statistics.js";
export { findingv2RequestSchema, type Findingv2Request } from "./models/findingv2-request.js";
export { generatedPolicySchema, type GeneratedPolicy } from "./models/generated-policy.js";
export {
  generatedPolicyPropertiesSchema,
  type GeneratedPolicyProperties,
} from "./models/generated-policy-properties.js";
export { generatedPolicyResultSchema, type GeneratedPolicyResult } from "./models/generated-policy-result.js";
export {
  getAccessPreviewResponseSchema,
  type GetAccessPreviewResponse,
} from "./models/get-access-preview-response.js";
export {
  getAnalyzedResourceResponseSchema,
  type GetAnalyzedResourceResponse,
} from "./models/get-analyzed-resource-response.js";
export { getAnalyzerResponseSchema, type GetAnalyzerResponse } from "./models/get-analyzer-response.js";
export {
  getArchiveRuleResponseSchema,
  type GetArchiveRuleResponse,
} from "./models/get-archive-rule-response.js";
export {
  getFindingRecommendationResponseSchema,
  type GetFindingRecommendationResponse,
} from "./models/get-finding-recommendation-response.js";
export { getFindingResponseSchema, type GetFindingResponse } from "./models/get-finding-response.js";
export { getFindingV2ResponseSchema, type GetFindingV2Response } from "./models/get-finding-v2-response.js";
export {
  getFindingsStatisticsResponseSchema,
  type GetFindingsStatisticsResponse,
} from "./models/get-findings-statistics-response.js";
export {
  getGeneratedPolicyResponseSchema,
  type GetGeneratedPolicyResponse,
} from "./models/get-generated-policy-response.js";
export { iamRoleConfigurationSchema, type IamRoleConfiguration } from "./models/iam-role-configuration.js";
export { inlineArchiveRuleSchema, type InlineArchiveRule } from "./models/inline-archive-rule.js";
export {
  internalAccessAnalysisRuleSchema,
  type InternalAccessAnalysisRule,
} from "./models/internal-access-analysis-rule.js";
export {
  internalAccessAnalysisRuleCriteriaSchema,
  type InternalAccessAnalysisRuleCriteria,
} from "./models/internal-access-analysis-rule-criteria.js";
export {
  internalAccessConfigurationSchema,
  type InternalAccessConfiguration,
} from "./models/internal-access-configuration.js";
export { internalAccessDetailsSchema, type InternalAccessDetails } from "./models/internal-access-details.js";
export {
  internalAccessFindingsStatisticsSchema,
  type InternalAccessFindingsStatistics,
} from "./models/internal-access-findings-statistics.js";
export {
  internalAccessResourceTypeDetailsSchema,
  type InternalAccessResourceTypeDetails,
} from "./models/internal-access-resource-type-details.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "./models/invalid-parameter-exception.js";
export {
  invalidParameterExceptionErrorSchema,
  type InvalidParameterExceptionError,
} from "./models/invalid-parameter-exception-error.js";
export { jobDetailsSchema, type JobDetails } from "./models/job-details.js";
export { jobErrorSchema, type JobError } from "./models/job-error.js";
export { kmsGrantConfigurationSchema, type KmsGrantConfiguration } from "./models/kms-grant-configuration.js";
export { kmsGrantConstraintsSchema, type KmsGrantConstraints } from "./models/kms-grant-constraints.js";
export { kmsKeyConfigurationSchema, type KmsKeyConfiguration } from "./models/kms-key-configuration.js";
export {
  listAccessPreviewFindingsResponseSchema,
  type ListAccessPreviewFindingsResponse,
} from "./models/list-access-preview-findings-response.js";
export {
  listAccessPreviewsResponseSchema,
  type ListAccessPreviewsResponse,
} from "./models/list-access-previews-response.js";
export {
  listAnalyzedResourcesResponseSchema,
  type ListAnalyzedResourcesResponse,
} from "./models/list-analyzed-resources-response.js";
export { listAnalyzersResponseSchema, type ListAnalyzersResponse } from "./models/list-analyzers-response.js";
export {
  listArchiveRulesResponseSchema,
  type ListArchiveRulesResponse,
} from "./models/list-archive-rules-response.js";
export { listFindingsResponseSchema, type ListFindingsResponse } from "./models/list-findings-response.js";
export {
  listFindingsV2ResponseSchema,
  type ListFindingsV2Response,
} from "./models/list-findings-v2-response.js";
export {
  listPolicyGenerationsResponseSchema,
  type ListPolicyGenerationsResponse,
} from "./models/list-policy-generations-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { locationSchema, type Location } from "./models/location.js";
export {
  networkOriginConfigurationSchema,
  type NetworkOriginConfiguration,
} from "./models/network-origin-configuration.js";
export { pathElementSchema, type PathElement } from "./models/path-element.js";
export {
  policyCheckAccessNotGrantedRequestSchema,
  type PolicyCheckAccessNotGrantedRequest,
} from "./models/policy-check-access-not-granted-request.js";
export {
  policyCheckNoNewAccessRequestSchema,
  type PolicyCheckNoNewAccessRequest,
} from "./models/policy-check-no-new-access-request.js";
export {
  policyCheckNoPublicAccessRequestSchema,
  type PolicyCheckNoPublicAccessRequest,
} from "./models/policy-check-no-public-access-request.js";
export {
  policyGenerationRequestSchema,
  type PolicyGenerationRequest,
} from "./models/policy-generation-request.js";
export {
  policyValidationRequestSchema,
  type PolicyValidationRequest,
} from "./models/policy-validation-request.js";
export { policyGenerationSchema, type PolicyGeneration } from "./models/policy-generation.js";
export {
  policyGenerationDetailsSchema,
  type PolicyGenerationDetails,
} from "./models/policy-generation-details.js";
export { positionSchema, type Position } from "./models/position.js";
export {
  rdsDbClusterSnapshotAttributeValueSchema,
  type RdsDbClusterSnapshotAttributeValue,
} from "./models/rds-db-cluster-snapshot-attribute-value.js";
export {
  rdsDbClusterSnapshotConfigurationSchema,
  type RdsDbClusterSnapshotConfiguration,
} from "./models/rds-db-cluster-snapshot-configuration.js";
export {
  rdsDbSnapshotAttributeValueSchema,
  type RdsDbSnapshotAttributeValue,
} from "./models/rds-db-snapshot-attribute-value.js";
export {
  rdsDbSnapshotConfigurationSchema,
  type RdsDbSnapshotConfiguration,
} from "./models/rds-db-snapshot-configuration.js";
export { reasonSummarySchema, type ReasonSummary } from "./models/reason-summary.js";
export { recommendationErrorSchema, type RecommendationError } from "./models/recommendation-error.js";
export { recommendedStepSchema, type RecommendedStep } from "./models/recommended-step.js";
export { resourceScanRequestSchema, type ResourceScanRequest } from "./models/resource-scan-request.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { resourceTypeDetailsSchema, type ResourceTypeDetails } from "./models/resource-type-details.js";
export {
  s3AccessPointConfigurationSchema,
  type S3AccessPointConfiguration,
} from "./models/s3-access-point-configuration.js";
export {
  s3BucketAclGrantConfigurationSchema,
  type S3BucketAclGrantConfiguration,
} from "./models/s3-bucket-acl-grant-configuration.js";
export { s3BucketConfigurationSchema, type S3BucketConfiguration } from "./models/s3-bucket-configuration.js";
export {
  s3ExpressDirectoryAccessPointConfigurationSchema,
  type S3ExpressDirectoryAccessPointConfiguration,
} from "./models/s3-express-directory-access-point-configuration.js";
export {
  s3ExpressDirectoryBucketConfigurationSchema,
  type S3ExpressDirectoryBucketConfiguration,
} from "./models/s3-express-directory-bucket-configuration.js";
export {
  s3PublicAccessBlockConfigurationSchema,
  type S3PublicAccessBlockConfiguration,
} from "./models/s3-public-access-block-configuration.js";
export {
  secretsManagerSecretConfigurationSchema,
  type SecretsManagerSecretConfiguration,
} from "./models/secrets-manager-secret-configuration.js";
export {
  serviceLinkedAnalyzerRequestSchema,
  type ServiceLinkedAnalyzerRequest,
} from "./models/service-linked-analyzer-request.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { snsTopicConfigurationSchema, type SnsTopicConfiguration } from "./models/sns-topic-configuration.js";
export { sortCriteriaSchema, type SortCriteria } from "./models/sort-criteria.js";
export { spanSchema, type Span } from "./models/span.js";
export { sqsQueueConfigurationSchema, type SqsQueueConfiguration } from "./models/sqs-queue-configuration.js";
export {
  startPolicyGenerationResponseSchema,
  type StartPolicyGenerationResponse,
} from "./models/start-policy-generation-response.js";
export { statusReasonSchema, type StatusReason } from "./models/status-reason.js";
export { substringSchema, type Substring } from "./models/substring.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { trailSchema, type Trail } from "./models/trail.js";
export { trailPropertiesSchema, type TrailProperties } from "./models/trail-properties.js";
export {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "./models/unprocessable-entity-exception.js";
export {
  unprocessableEntityExceptionErrorSchema,
  type UnprocessableEntityExceptionError,
} from "./models/unprocessable-entity-exception-error.js";
export {
  unusedAccessConfigurationSchema,
  type UnusedAccessConfiguration,
} from "./models/unused-access-configuration.js";
export {
  unusedAccessFindingsStatisticsSchema,
  type UnusedAccessFindingsStatistics,
} from "./models/unused-access-findings-statistics.js";
export {
  unusedAccessTypeStatisticsSchema,
  type UnusedAccessTypeStatistics,
} from "./models/unused-access-type-statistics.js";
export { unusedActionSchema, type UnusedAction } from "./models/unused-action.js";
export { unusedIamRoleDetailsSchema, type UnusedIamRoleDetails } from "./models/unused-iam-role-details.js";
export {
  unusedIamUserAccessKeyDetailsSchema,
  type UnusedIamUserAccessKeyDetails,
} from "./models/unused-iam-user-access-key-details.js";
export {
  unusedIamUserPasswordDetailsSchema,
  type UnusedIamUserPasswordDetails,
} from "./models/unused-iam-user-password-details.js";
export {
  unusedPermissionDetailsSchema,
  type UnusedPermissionDetails,
} from "./models/unused-permission-details.js";
export {
  unusedPermissionsRecommendedStepSchema,
  type UnusedPermissionsRecommendedStep,
} from "./models/unused-permissions-recommended-step.js";
export {
  updateAnalyzerResponseSchema,
  type UpdateAnalyzerResponse,
} from "./models/update-analyzer-response.js";
export { validatePolicyFindingSchema, type ValidatePolicyFinding } from "./models/validate-policy-finding.js";
export {
  validatePolicyResponseSchema,
  type ValidatePolicyResponse,
} from "./models/validate-policy-response.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { vpcConfigurationSchema, type VpcConfiguration } from "./models/vpc-configuration.js";

export {
  CoreError as AmazonIamAccessAnalyzerError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
