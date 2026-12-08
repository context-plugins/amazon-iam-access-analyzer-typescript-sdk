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
  analyzerArchiveRuleRequestUpdateArchiveRuleSchema,
  type AnalyzerArchiveRuleRequestUpdateArchiveRule,
} from "../models/analyzer-archive-rule-request-update-archive-rule.js";
import {
  analyzerArchiveRuleRequestSchema,
  type AnalyzerArchiveRuleRequest,
} from "../models/analyzer-archive-rule-request.js";
import {
  analyzerFindingsStatisticsRequestSchema,
  type AnalyzerFindingsStatisticsRequest,
} from "../models/analyzer-findings-statistics-request.js";
import { analyzerRequestSchema, type AnalyzerRequest } from "../models/analyzer-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAnalyzerResponseSchema,
  type CreateAnalyzerResponse,
} from "../models/create-analyzer-response.js";
import { getAnalyzerResponseSchema, type GetAnalyzerResponse } from "../models/get-analyzer-response.js";
import {
  getArchiveRuleResponseSchema,
  type GetArchiveRuleResponse,
} from "../models/get-archive-rule-response.js";
import {
  getFindingsStatisticsResponseSchema,
  type GetFindingsStatisticsResponse,
} from "../models/get-findings-statistics-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnalyzersResponseSchema,
  type ListAnalyzersResponse,
} from "../models/list-analyzers-response.js";
import {
  listArchiveRulesResponseSchema,
  type ListArchiveRulesResponse,
} from "../models/list-archive-rules-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAnalyzerResponseSchema,
  type UpdateAnalyzerResponse,
} from "../models/update-analyzer-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Analyzer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Analyzer
   *
   * @remarks
   * Creates an analyzer for your account.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.CreateAnalyzerError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAnalyzer(
    request: Analyzer.CreateAnalyzerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAnalyzerResponse, Analyzer.CreateAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analyzer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => analyzerRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAnalyzerResponseSchema },
        errorFactory: Analyzer.CreateAnalyzerError,
      },
      options,
    );
  }

  /**
   * Create Archive Rule
   *
   * @remarks
   * Creates an archive rule for the specified analyzer. Archive rules automatically archive new
   * findings that meet the criteria you define when you create the rule. To learn about filter keys
   * that you can use to create an archive rule, see IAM Access Analyzer filter keys in the IAM User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.CreateArchiveRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createArchiveRule(
    request: Analyzer.CreateArchiveRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Analyzer.CreateArchiveRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}/archive-rule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyzerArchiveRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Analyzer.CreateArchiveRuleError,
      },
      options,
    );
  }

  /**
   * Delete Analyzer
   *
   * @remarks
   * Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled
   * for the account or organization in the current or specific Region. All findings that were
   * generated by the analyzer are deleted. You cannot undo this action.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.DeleteAnalyzerError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnalyzer(
    request: Analyzer.DeleteAnalyzerRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Analyzer.DeleteAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Analyzer.DeleteAnalyzerError,
      },
      options,
    );
  }

  /**
   * Delete Archive Rule
   *
   * @remarks
   * Deletes the specified archive rule.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.DeleteArchiveRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteArchiveRule(
    request: Analyzer.DeleteArchiveRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Analyzer.DeleteArchiveRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}/archive-rule/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "analyzerName", value: request.analyzerName, schema: s.string() },
          { name: "ruleName", value: request.ruleName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Analyzer.DeleteArchiveRuleError,
      },
      options,
    );
  }

  /**
   * Get Analyzer
   *
   * @remarks
   * Retrieves information about the specified analyzer.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.GetAnalyzerError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnalyzer(
    request: Analyzer.GetAnalyzerRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnalyzerResponse, Analyzer.GetAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnalyzerResponseSchema },
        errorFactory: Analyzer.GetAnalyzerError,
      },
      options,
    );
  }

  /**
   * Get Archive Rule
   *
   * @remarks
   * Retrieves information about an archive rule. To learn about filter keys that you can use to
   * create an archive rule, see IAM Access Analyzer filter keys in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.GetArchiveRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getArchiveRule(
    request: Analyzer.GetArchiveRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetArchiveRuleResponse, Analyzer.GetArchiveRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}/archive-rule/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "analyzerName", value: request.analyzerName, schema: s.string() },
          { name: "ruleName", value: request.ruleName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getArchiveRuleResponseSchema },
        errorFactory: Analyzer.GetArchiveRuleError,
      },
      options,
    );
  }

  /**
   * Get Findings Statistics
   *
   * @remarks
   * Retrieves a list of aggregated finding statistics for an external access or unused access
   * analyzer.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.GetFindingsStatisticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsStatistics(
    request: Analyzer.GetFindingsStatisticsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFindingsStatisticsResponse, Analyzer.GetFindingsStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analyzer/findings/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyzerFindingsStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsStatisticsResponseSchema },
        errorFactory: Analyzer.GetFindingsStatisticsError,
      },
      options,
    );
  }

  /**
   * List Analyzers
   *
   * @remarks
   * Retrieves a list of analyzers.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.ListAnalyzersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnalyzers(
    request: Analyzer.ListAnalyzersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAnalyzersResponse, Analyzer.ListAnalyzersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analyzer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAnalyzersResponseSchema },
        errorFactory: Analyzer.ListAnalyzersError,
      },
      options,
    );
  }

  /**
   * List Archive Rules
   *
   * @remarks
   * Retrieves a list of archive rules created for the specified analyzer.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.ListArchiveRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listArchiveRules(
    request: Analyzer.ListArchiveRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListArchiveRulesResponse, Analyzer.ListArchiveRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}/archive-rule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listArchiveRulesResponseSchema },
        errorFactory: Analyzer.ListArchiveRulesError,
      },
      options,
    );
  }

  /**
   * Update Analyzer
   *
   * @remarks
   * Modifies the configuration of an existing analyzer. This action is not supported for external
   * access analyzers.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.UpdateAnalyzerError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAnalyzer(
    request: Analyzer.UpdateAnalyzerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAnalyzerResponse, Analyzer.UpdateAnalyzerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "analyzerName", value: request.analyzerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateAnalyzerResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAnalyzerResponseSchema },
        errorFactory: Analyzer.UpdateAnalyzerError,
      },
      options,
    );
  }

  /**
   * Update Archive Rule
   *
   * @remarks
   * Updates the criteria and values for the specified archive rule.
   *
   * @returns Success
   *
   * @throws {@link Analyzer.UpdateArchiveRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateArchiveRule(
    request: Analyzer.UpdateArchiveRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Analyzer.UpdateArchiveRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analyzer/{analyzerName}/archive-rule/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "analyzerName", value: request.analyzerName, schema: s.string() },
          { name: "ruleName", value: request.ruleName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyzerArchiveRuleRequestUpdateArchiveRuleSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Analyzer.UpdateArchiveRuleError,
      },
      options,
    );
  }
}

export namespace Analyzer {
  export type CreateAnalyzerRequest = {
    body?: AnalyzerRequest;
  };

  export class CreateAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnalyzerError> = [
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

  export type CreateArchiveRuleRequest = {
    /** The name of the created analyzer. */
    analyzerName: string;
    body?: AnalyzerArchiveRuleRequest;
  };

  export class CreateArchiveRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateArchiveRuleError> = [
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

  export type DeleteAnalyzerRequest = {
    /** The name of the analyzer to delete. */
    analyzerName: string;
    /** A client token. */
    clientToken?: string;
  };

  export class DeleteAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnalyzerError> = [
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

  export type DeleteArchiveRuleRequest = {
    /** The name of the analyzer that associated with the archive rule to delete. */
    analyzerName: string;
    /** The name of the rule to delete. */
    ruleName: string;
    /** A client token. */
    clientToken?: string;
  };

  export class DeleteArchiveRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteArchiveRuleError> = [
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

  export type GetAnalyzerRequest = {
    /** The name of the analyzer retrieved. */
    analyzerName: string;
  };

  export class GetAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalyzerError> = [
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

  export type GetArchiveRuleRequest = {
    /** The name of the analyzer to retrieve rules from. */
    analyzerName: string;
    /** The name of the rule to retrieve. */
    ruleName: string;
  };

  export class GetArchiveRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetArchiveRuleError> = [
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

  export type GetFindingsStatisticsRequest = {
    body?: AnalyzerFindingsStatisticsRequest;
  };

  export class GetFindingsStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsStatisticsError> = [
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

  export type ListAnalyzersRequest = {
    /** A token used for pagination of results returned. */
    nextToken?: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** The type of analyzer. */
    type?: string;
  };

  export class ListAnalyzersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalyzersError> = [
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

  export type ListArchiveRulesRequest = {
    /** The name of the analyzer to retrieve rules from. */
    analyzerName: string;
    /** A token used for pagination of results returned. */
    nextToken?: string;
    /** The maximum number of results to return in the request. */
    maxResults?: number;
  };

  export class ListArchiveRulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListArchiveRulesError> = [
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

  export type UpdateAnalyzerRequest = {
    /** The name of the analyzer to modify. */
    analyzerName: string;
    body?: UpdateAnalyzerResponse;
  };

  export class UpdateAnalyzerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnalyzerError> = [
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

  export type UpdateArchiveRuleRequest = {
    /** The name of the analyzer to update the archive rules for. */
    analyzerName: string;
    /** The name of the rule to update. */
    ruleName: string;
    body?: AnalyzerArchiveRuleRequestUpdateArchiveRule;
  };

  export class UpdateArchiveRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateArchiveRuleError> = [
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
