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
  analyzedResourceRequestSchema,
  type AnalyzedResourceRequest,
} from "../models/analyzed-resource-request.js";
import {
  getAnalyzedResourceResponseSchema,
  type GetAnalyzedResourceResponse,
} from "../models/get-analyzed-resource-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnalyzedResourcesResponseSchema,
  type ListAnalyzedResourcesResponse,
} from "../models/list-analyzed-resources-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AnalyzedResourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Analyzed Resource
   *
   * @remarks
   * Retrieves information about a resource that was analyzed. This action is supported only for
   * external access analyzers.
   *
   * @returns Success
   *
   * @throws {@link AnalyzedResourceApi.GetAnalyzedResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnalyzedResource(
    request: AnalyzedResourceApi.GetAnalyzedResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnalyzedResourceResponse, AnalyzedResourceApi.GetAnalyzedResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analyzed-resource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "analyzerArn", value: request.analyzerArn, schema: s.string() },
          { name: "resourceArn", value: request.resourceArn, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnalyzedResourceResponseSchema },
        errorFactory: AnalyzedResourceApi.GetAnalyzedResourceError,
      },
      options,
    );
  }

  /**
   * List Analyzed Resources
   *
   * @remarks
   * Retrieves a list of resources of the specified type that have been analyzed by the specified
   * analyzer.
   *
   * @returns Success
   *
   * @throws {@link AnalyzedResourceApi.ListAnalyzedResourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnalyzedResources(
    request: AnalyzedResourceApi.ListAnalyzedResourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAnalyzedResourcesResponse, AnalyzedResourceApi.ListAnalyzedResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analyzed-resource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyzedResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAnalyzedResourcesResponseSchema },
        errorFactory: AnalyzedResourceApi.ListAnalyzedResourcesError,
      },
      options,
    );
  }
}

export namespace AnalyzedResourceApi {
  export type GetAnalyzedResourceRequest = {
    /** The ARN of the analyzer to retrieve information from. */
    analyzerArn: string;
    /** The ARN of the resource to retrieve information about. */
    resourceArn: string;
  };

  export class GetAnalyzedResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalyzedResourceError> = [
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

  export type ListAnalyzedResourcesRequest = {
    body?: AnalyzedResourceRequest;
  };

  export class ListAnalyzedResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalyzedResourcesError> = [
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
