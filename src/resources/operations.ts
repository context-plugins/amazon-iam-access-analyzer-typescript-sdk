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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createServiceLinkedAnalyzerResponseSchema,
  type CreateServiceLinkedAnalyzerResponse,
} from "../models/create-service-linked-analyzer-response.js";
import { findingv2RequestSchema, type Findingv2Request } from "../models/findingv2-request.js";
import {
  getFindingRecommendationResponseSchema,
  type GetFindingRecommendationResponse,
} from "../models/get-finding-recommendation-response.js";
import { getFindingV2ResponseSchema, type GetFindingV2Response } from "../models/get-finding-v2-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listFindingsV2ResponseSchema,
  type ListFindingsV2Response,
} from "../models/list-findings-v2-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceLinkedAnalyzerRequestSchema,
  type ServiceLinkedAnalyzerRequest,
} from "../models/service-linked-analyzer-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Service Linked Analyzer
   *
   * @remarks
   * Creates a service-linked analyzer managed by an Amazon Web Services service. This operation can
   * only be invoked by authorized Amazon Web Services services. Direct customer invocation returns
   * AccessDeniedException. Service-linked analyzers enable Amazon Web Services services to create
   * and manage analyzers on behalf of customers. The lifecycle of these analyzers is managed by the
   * calling service.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateServiceLinkedAnalyzerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createServiceLinkedAnalyzer(
    request: Operations.CreateServiceLinkedAnalyzerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateServiceLinkedAnalyzerResponse, Operations.CreateServiceLinkedAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/service-linked-analyzer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => serviceLinkedAnalyzerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createServiceLinkedAnalyzerResponseSchema },
        errorFactory: Operations.CreateServiceLinkedAnalyzerError,
      },
      options,
    );
  }

  /**
   * Delete Service Linked Analyzer
   *
   * @remarks
   * Deletes a service-linked analyzer. This operation can be invoked by both authorized Amazon Web
   * Services services and customers. When invoked by a customer, IAM Access Analyzer performs a
   * callback to the managing service to verify whether the analyzer is still in use and can be
   * deleted. If the service indicates the analyzer is still in use, the deletion is rejected with
   * ConflictException.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteServiceLinkedAnalyzerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteServiceLinkedAnalyzer(
    request: Operations.DeleteServiceLinkedAnalyzerRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteServiceLinkedAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/service-linked-analyzer/{analyzerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteServiceLinkedAnalyzerError,
      },
      options,
    );
  }

  /**
   * Generate Finding Recommendation
   *
   * @remarks
   * Creates a recommendation for an unused permissions finding.
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateFindingRecommendationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  generateFindingRecommendation(
    request: Operations.GenerateFindingRecommendationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.GenerateFindingRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recommendation/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "analyzerArn", value: request.analyzerArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.GenerateFindingRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Finding Recommendation
   *
   * @remarks
   * Retrieves information about a finding recommendation for the specified analyzer.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFindingRecommendationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingRecommendation(
    request: Operations.GetFindingRecommendationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFindingRecommendationResponse, Operations.GetFindingRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recommendation/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "analyzerArn", value: request.analyzerArn, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFindingRecommendationResponseSchema },
        errorFactory: Operations.GetFindingRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Finding V2
   *
   * @remarks
   * Retrieves information about the specified finding. GetFinding and GetFindingV2 both use
   * access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have
   * permission to perform the access-analyzer:GetFinding action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFindingV2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingV2(
    request: Operations.GetFindingV2Request,
    options?: RequestOptions,
  ): ApiPromise<GetFindingV2Response, Operations.GetFindingV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/findingv2/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "analyzerArn", value: request.analyzerArn, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFindingV2ResponseSchema },
        errorFactory: Operations.GetFindingV2Error,
      },
      options,
    );
  }

  /**
   * List Findings V2
   *
   * @remarks
   * Retrieves a list of findings generated by the specified analyzer. ListFindings and
   * ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy
   * statement. You must have permission to perform the access-analyzer:ListFindings action. To
   * learn about filter keys that you can use to retrieve a list of findings, see IAM Access
   * Analyzer filter keys in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFindingsV2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindingsV2(
    request: Operations.ListFindingsV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListFindingsV2Response, Operations.ListFindingsV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/findingv2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => findingv2RequestSchema)) },
      },
      {
        success: { kind: "json", schema: listFindingsV2ResponseSchema },
        errorFactory: Operations.ListFindingsV2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateServiceLinkedAnalyzerRequest = {
    body?: ServiceLinkedAnalyzerRequest;
  };

  export class CreateServiceLinkedAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceLinkedAnalyzerError> = [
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

  export type DeleteServiceLinkedAnalyzerRequest = {
    /**
     * The name of the service-linked analyzer to delete. Service-linked analyzer names follow the
     * format _AccessAnalyzerFor{ServiceName}-{Id}.
     */
    analyzerName: string;
    /** A client token. */
    clientToken?: string;
  };

  export class DeleteServiceLinkedAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceLinkedAnalyzerError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GenerateFindingRecommendationRequest = {
    /** The unique ID for the finding recommendation. */
    id: string;
    /** The ARN of the analyzer used to generate the finding recommendation. */
    analyzerArn: string;
  };

  export class GenerateFindingRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateFindingRecommendationError> = [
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

  export type GetFindingRecommendationRequest = {
    /** The unique ID for the finding recommendation. */
    id: string;
    /** The ARN of the analyzer used to generate the finding recommendation. */
    analyzerArn: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token used for pagination of results returned. */
    nextToken?: string;
  };

  export class GetFindingRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingRecommendationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetFindingV2Request = {
    /** The ID of the finding to retrieve. */
    id: string;
    /** The ARN of the analyzer that generated the finding. */
    analyzerArn: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token used for pagination of results returned. */
    nextToken?: string;
  };

  export class GetFindingV2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingV2Error> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFindingsV2Request = {
    body?: Findingv2Request;
  };

  export class ListFindingsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingsV2Error> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
