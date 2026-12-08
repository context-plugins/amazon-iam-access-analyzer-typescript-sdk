import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  checkAccessNotGrantedResponseSchema,
  type CheckAccessNotGrantedResponse,
} from "../models/check-access-not-granted-response.js";
import {
  checkNoNewAccessResponseSchema,
  type CheckNoNewAccessResponse,
} from "../models/check-no-new-access-response.js";
import {
  checkNoPublicAccessResponseSchema,
  type CheckNoPublicAccessResponse,
} from "../models/check-no-public-access-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getGeneratedPolicyResponseSchema,
  type GetGeneratedPolicyResponse,
} from "../models/get-generated-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listPolicyGenerationsResponseSchema,
  type ListPolicyGenerationsResponse,
} from "../models/list-policy-generations-response.js";
import {
  policyCheckAccessNotGrantedRequestSchema,
  type PolicyCheckAccessNotGrantedRequest,
} from "../models/policy-check-access-not-granted-request.js";
import {
  policyCheckNoNewAccessRequestSchema,
  type PolicyCheckNoNewAccessRequest,
} from "../models/policy-check-no-new-access-request.js";
import {
  policyCheckNoPublicAccessRequestSchema,
  type PolicyCheckNoPublicAccessRequest,
} from "../models/policy-check-no-public-access-request.js";
import {
  policyGenerationRequestSchema,
  type PolicyGenerationRequest,
} from "../models/policy-generation-request.js";
import {
  policyValidationRequestSchema,
  type PolicyValidationRequest,
} from "../models/policy-validation-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startPolicyGenerationResponseSchema,
  type StartPolicyGenerationResponse,
} from "../models/start-policy-generation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import {
  validatePolicyResponseSchema,
  type ValidatePolicyResponse,
} from "../models/validate-policy-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Policy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Policy Generation
   *
   * @remarks
   * Cancels the requested policy generation.
   *
   * @returns Success
   *
   * @throws {@link Policy.CancelPolicyGenerationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelPolicyGeneration(
    request: Policy.CancelPolicyGenerationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Policy.CancelPolicyGenerationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/policy/generation/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Policy.CancelPolicyGenerationError,
      },
      options,
    );
  }

  /**
   * Check Access Not Granted
   *
   * @remarks
   * Checks whether the specified access isn't allowed by a policy.
   *
   * @returns Success
   *
   * @throws {@link Policy.CheckAccessNotGrantedError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkAccessNotGranted(
    request: Policy.CheckAccessNotGrantedRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CheckAccessNotGrantedResponse, Policy.CheckAccessNotGrantedError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policy/check-access-not-granted"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyCheckAccessNotGrantedRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: checkAccessNotGrantedResponseSchema },
        errorFactory: Policy.CheckAccessNotGrantedError,
      },
      options,
    );
  }

  /**
   * Check No New Access
   *
   * @remarks
   * Checks whether new access is allowed for an updated policy when compared to the existing
   * policy. You can find examples for reference policies and learn how to set up and run a custom
   * policy check for new access in the IAM Access Analyzer custom policy checks samples repository
   * on GitHub. The reference policies in this repository are meant to be passed to the
   * existingPolicyDocument request parameter.
   *
   * @returns Success
   *
   * @throws {@link Policy.CheckNoNewAccessError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkNoNewAccess(
    request: Policy.CheckNoNewAccessRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CheckNoNewAccessResponse, Policy.CheckNoNewAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policy/check-no-new-access"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyCheckNoNewAccessRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: checkNoNewAccessResponseSchema },
        errorFactory: Policy.CheckNoNewAccessError,
      },
      options,
    );
  }

  /**
   * Check No Public Access
   *
   * @remarks
   * Checks whether a resource policy can grant public access to the specified resource type.
   *
   * @returns Success
   *
   * @throws {@link Policy.CheckNoPublicAccessError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkNoPublicAccess(
    request: Policy.CheckNoPublicAccessRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CheckNoPublicAccessResponse, Policy.CheckNoPublicAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policy/check-no-public-access"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyCheckNoPublicAccessRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: checkNoPublicAccessResponseSchema },
        errorFactory: Policy.CheckNoPublicAccessError,
      },
      options,
    );
  }

  /**
   * Get Generated Policy
   *
   * @remarks
   * Retrieves the policy that was generated using StartPolicyGeneration.
   *
   * @returns Success
   *
   * @throws {@link Policy.GetGeneratedPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGeneratedPolicy(
    request: Policy.GetGeneratedPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGeneratedPolicyResponse, Policy.GetGeneratedPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policy/generation/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          {
            name: "includeResourcePlaceholders",
            value: request.includeResourcePlaceholders,
            schema: s.optional(s.boolean()),
          },
          {
            name: "includeServiceLevelTemplate",
            value: request.includeServiceLevelTemplate,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGeneratedPolicyResponseSchema },
        errorFactory: Policy.GetGeneratedPolicyError,
      },
      options,
    );
  }

  /**
   * List Policy Generations
   *
   * @remarks
   * Lists all of the policy generations requested in the last seven days.
   *
   * @returns Success
   *
   * @throws {@link Policy.ListPolicyGenerationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPolicyGenerations(
    request: Policy.ListPolicyGenerationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPolicyGenerationsResponse, Policy.ListPolicyGenerationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policy/generation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "principalArn", value: request.principalArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyGenerationsResponseSchema },
        errorFactory: Policy.ListPolicyGenerationsError,
      },
      options,
    );
  }

  /**
   * Start Policy Generation
   *
   * @remarks
   * Starts the policy generation request.
   *
   * @returns Success
   *
   * @throws {@link Policy.StartPolicyGenerationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPolicyGeneration(
    request: Policy.StartPolicyGenerationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartPolicyGenerationResponse, Policy.StartPolicyGenerationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/policy/generation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyGenerationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startPolicyGenerationResponseSchema },
        errorFactory: Policy.StartPolicyGenerationError,
      },
      options,
    );
  }

  /**
   * Validate Policy
   *
   * @remarks
   * Requests the validation of a policy and returns a list of findings. The findings help you
   * identify issues and provide actionable recommendations to resolve the issue and enable you to
   * author functional policies that meet security best practices.
   *
   * @returns Success
   *
   * @throws {@link Policy.ValidatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validatePolicy(
    request: Policy.ValidatePolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ValidatePolicyResponse, Policy.ValidatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policy/validation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyValidationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: validatePolicyResponseSchema },
        errorFactory: Policy.ValidatePolicyError,
      },
      options,
    );
  }
}

export namespace Policy {
  export type CancelPolicyGenerationRequest = {
    /**
     * The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with
     * GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to
     * cancel the policy generation request.
     */
    jobId: string;
  };

  export class CancelPolicyGenerationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelPolicyGenerationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CheckAccessNotGrantedRequest = {
    body?: PolicyCheckAccessNotGrantedRequest;
  };

  export class CheckAccessNotGrantedError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckAccessNotGrantedError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type CheckNoNewAccessRequest = {
    body?: PolicyCheckNoNewAccessRequest;
  };

  export class CheckNoNewAccessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckNoNewAccessError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type CheckNoPublicAccessRequest = {
    body?: PolicyCheckNoPublicAccessRequest;
  };

  export class CheckNoPublicAccessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckNoPublicAccessError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type GetGeneratedPolicyRequest = {
    /**
     * The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with
     * GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to
     * cancel the policy generation request.
     */
    jobId: string;
    /**
     * The level of detail that you want to generate. You can specify whether to generate policies
     * with placeholders for resource ARNs for actions that support resource level granularity in
     * policies. For example, in the resource section of a policy, you can receive a placeholder
     * such as "Resource":"arn:aws:s3:::${BucketName}" instead of "*".
     */
    includeResourcePlaceholders?: boolean;
    /**
     * The level of detail that you want to generate. You can specify whether to generate
     * service-level policies. IAM Access Analyzer uses iam:servicelastaccessed to identify services
     * that have been used recently to create this service-level template.
     */
    includeServiceLevelTemplate?: boolean;
  };

  export class GetGeneratedPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGeneratedPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPolicyGenerationsRequest = {
    /**
     * The ARN of the IAM entity (user or role) for which you are generating a policy. Use this with
     * ListGeneratedPolicies to filter the results to only include results for a specific principal.
     */
    principalArn?: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token used for pagination of results returned. */
    nextToken?: string;
  };

  export class ListPolicyGenerationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyGenerationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartPolicyGenerationRequest = {
    body?: PolicyGenerationRequest;
  };

  export class StartPolicyGenerationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPolicyGenerationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ValidatePolicyRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token used for pagination of results returned. */
    nextToken?: string;
    body?: PolicyValidationRequest;
  };

  export class ValidatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidatePolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
