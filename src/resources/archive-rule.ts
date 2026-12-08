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
import { archiveRuleRequestSchema, type ArchiveRuleRequest } from "../models/archive-rule-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getArchiveRuleResponseSchema,
  type GetArchiveRuleResponse,
} from "../models/get-archive-rule-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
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
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ArchiveRule {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Apply Archive Rule
   *
   * @remarks
   * Retroactively applies the archive rule to existing findings that meet the archive rule
   * criteria.
   *
   * @returns Success
   *
   * @throws {@link ArchiveRule.ApplyArchiveRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  applyArchiveRule(
    request: ArchiveRule.ApplyArchiveRuleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, ArchiveRule.ApplyArchiveRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/archive-rule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => archiveRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ArchiveRule.ApplyArchiveRuleError,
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
   * @throws {@link ArchiveRule.CreateArchiveRule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createArchiveRule2(
    request: ArchiveRule.CreateArchiveRule2Request,
    options?: RequestOptions,
  ): ApiPromise<string, ArchiveRule.CreateArchiveRule2Error> {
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
        errorFactory: ArchiveRule.CreateArchiveRule2Error,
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
   * @throws {@link ArchiveRule.DeleteArchiveRule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteArchiveRule2(
    request: ArchiveRule.DeleteArchiveRule2Request,
    options?: RequestOptions,
  ): ApiPromise<string, ArchiveRule.DeleteArchiveRule2Error> {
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
        errorFactory: ArchiveRule.DeleteArchiveRule2Error,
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
   * @throws {@link ArchiveRule.GetArchiveRule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getArchiveRule2(
    request: ArchiveRule.GetArchiveRule2Request,
    options?: RequestOptions,
  ): ApiPromise<GetArchiveRuleResponse, ArchiveRule.GetArchiveRule2Error> {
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
        errorFactory: ArchiveRule.GetArchiveRule2Error,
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
   * @throws {@link ArchiveRule.ListArchiveRules2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listArchiveRules2(
    request: ArchiveRule.ListArchiveRules2Request,
    options?: RequestOptions,
  ): ApiPromise<ListArchiveRulesResponse, ArchiveRule.ListArchiveRules2Error> {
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
        errorFactory: ArchiveRule.ListArchiveRules2Error,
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
   * @throws {@link ArchiveRule.UpdateArchiveRule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamAccessAnalyzerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateArchiveRule2(
    request: ArchiveRule.UpdateArchiveRule2Request,
    options?: RequestOptions,
  ): ApiPromise<string, ArchiveRule.UpdateArchiveRule2Error> {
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
        errorFactory: ArchiveRule.UpdateArchiveRule2Error,
      },
      options,
    );
  }
}

export namespace ArchiveRule {
  export type ApplyArchiveRuleRequest = {
    body?: ArchiveRuleRequest;
  };

  export class ApplyArchiveRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApplyArchiveRuleError> = [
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

  export type CreateArchiveRule2Request = {
    /** The name of the created analyzer. */
    analyzerName: string;
    body?: AnalyzerArchiveRuleRequest;
  };

  export class CreateArchiveRule2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateArchiveRule2Error> = [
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

  export type DeleteArchiveRule2Request = {
    /** The name of the analyzer that associated with the archive rule to delete. */
    analyzerName: string;
    /** The name of the rule to delete. */
    ruleName: string;
    /** A client token. */
    clientToken?: string;
  };

  export class DeleteArchiveRule2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteArchiveRule2Error> = [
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

  export type GetArchiveRule2Request = {
    /** The name of the analyzer to retrieve rules from. */
    analyzerName: string;
    /** The name of the rule to retrieve. */
    ruleName: string;
  };

  export class GetArchiveRule2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetArchiveRule2Error> = [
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

  export type ListArchiveRules2Request = {
    /** The name of the analyzer to retrieve rules from. */
    analyzerName: string;
    /** A token used for pagination of results returned. */
    nextToken?: string;
    /** The maximum number of results to return in the request. */
    maxResults?: number;
  };

  export class ListArchiveRules2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListArchiveRules2Error> = [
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

  export type UpdateArchiveRule2Request = {
    /** The name of the analyzer to update the archive rules for. */
    analyzerName: string;
    /** The name of the rule to update. */
    ruleName: string;
    body?: AnalyzerArchiveRuleRequestUpdateArchiveRule;
  };

  export class UpdateArchiveRule2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateArchiveRule2Error> = [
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
