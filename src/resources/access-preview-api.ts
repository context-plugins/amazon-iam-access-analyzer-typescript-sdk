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
  accessPreviewRequestListAccessPreviewFindingsSchema,
  type AccessPreviewRequestListAccessPreviewFindings,
} from "../models/access-preview-request-list-access-preview-findings.js";
import { accessPreviewRequestSchema, type AccessPreviewRequest } from "../models/access-preview-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAccessPreviewResponseSchema,
  type CreateAccessPreviewResponse,
} from "../models/create-access-preview-response.js";
import {
  getAccessPreviewResponseSchema,
  type GetAccessPreviewResponse,
} from "../models/get-access-preview-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAccessPreviewFindingsResponseSchema,
  type ListAccessPreviewFindingsResponse,
} from "../models/list-access-preview-findings-response.js";
import {
  listAccessPreviewsResponseSchema,
  type ListAccessPreviewsResponse,
} from "../models/list-access-previews-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AccessPreviewApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Preview
   *
   * @remarks
   * Creates an access preview that allows you to preview IAM Access Analyzer findings for your
   * resource before deploying resource permissions.
   *
   * @returns Success
   *
   * @throws {@link AccessPreviewApi.CreateAccessPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAccessPreview(
    request: AccessPreviewApi.CreateAccessPreviewRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAccessPreviewResponse, AccessPreviewApi.CreateAccessPreviewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/access-preview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessPreviewRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAccessPreviewResponseSchema },
        errorFactory: AccessPreviewApi.CreateAccessPreviewError,
      },
      options,
    );
  }

  /**
   * Get Access Preview
   *
   * @remarks
   * Retrieves information about an access preview for the specified analyzer.
   *
   * @returns Success
   *
   * @throws {@link AccessPreviewApi.GetAccessPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccessPreview(
    request: AccessPreviewApi.GetAccessPreviewRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAccessPreviewResponse, AccessPreviewApi.GetAccessPreviewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/access-preview/{accessPreviewId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "accessPreviewId", value: request.accessPreviewId, schema: s.string() }],
        query: [{ name: "analyzerArn", value: request.analyzerArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAccessPreviewResponseSchema },
        errorFactory: AccessPreviewApi.GetAccessPreviewError,
      },
      options,
    );
  }

  /**
   * List Access Preview Findings
   *
   * @remarks
   * Retrieves a list of access preview findings generated by the specified access preview.
   *
   * @returns Success
   *
   * @throws {@link AccessPreviewApi.ListAccessPreviewFindingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccessPreviewFindings(
    request: AccessPreviewApi.ListAccessPreviewFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccessPreviewFindingsResponse, AccessPreviewApi.ListAccessPreviewFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/access-preview/{accessPreviewId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "accessPreviewId", value: request.accessPreviewId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessPreviewRequestListAccessPreviewFindingsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAccessPreviewFindingsResponseSchema },
        errorFactory: AccessPreviewApi.ListAccessPreviewFindingsError,
      },
      options,
    );
  }

  /**
   * List Access Previews
   *
   * @remarks
   * Retrieves a list of access previews for the specified analyzer.
   *
   * @returns Success
   *
   * @throws {@link AccessPreviewApi.ListAccessPreviewsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccessPreviews(
    request: AccessPreviewApi.ListAccessPreviewsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccessPreviewsResponse, AccessPreviewApi.ListAccessPreviewsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/access-preview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "analyzerArn", value: request.analyzerArn, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccessPreviewsResponseSchema },
        errorFactory: AccessPreviewApi.ListAccessPreviewsError,
      },
      options,
    );
  }
}

export namespace AccessPreviewApi {
  export type CreateAccessPreviewRequest = {
    body?: AccessPreviewRequest;
  };

  export class CreateAccessPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessPreviewError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAccessPreviewRequest = {
    /** The unique ID for the access preview. */
    accessPreviewId: string;
    /** The ARN of the analyzer used to generate the access preview. */
    analyzerArn: string;
  };

  export class GetAccessPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPreviewError> = [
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

  export type ListAccessPreviewFindingsRequest = {
    /** The unique ID for the access preview. */
    accessPreviewId: string;
    body?: AccessPreviewRequestListAccessPreviewFindings;
  };

  export class ListAccessPreviewFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessPreviewFindingsError> = [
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

  export type ListAccessPreviewsRequest = {
    /** The ARN of the analyzer used to generate the access preview. */
    analyzerArn: string;
    /** A token used for pagination of results returned. */
    nextToken?: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
  };

  export class ListAccessPreviewsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessPreviewsError> = [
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
