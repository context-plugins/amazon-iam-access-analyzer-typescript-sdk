<!-- Generated file — do not edit; regenerated with the SDK. -->

# Analyzer — operations

Accessor: `client.analyzer` · Source: `src/resources/analyzer.ts` · 11 operations · Request and error types: namespace `Analyzer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnalyzer

- **Signature**: `createAnalyzer(request?: Analyzer.CreateAnalyzerRequest, options?: RequestOptions): ApiPromise<CreateAnalyzerResponse, Analyzer.CreateAnalyzerError>`
- **Wire**: `PUT /analyzer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAnalyzerResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.CreateAnalyzerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.CreateAnalyzerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AnalyzerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyzerRequest` | `analyzerRequestSchema` | `src/models/analyzer-request.ts` |
| `CreateAnalyzerResponse` | `createAnalyzerResponseSchema` | `src/models/create-analyzer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createArchiveRule

- **Signature**: `createArchiveRule(request: Analyzer.CreateArchiveRuleRequest, options?: RequestOptions): ApiPromise<string, Analyzer.CreateArchiveRuleError>`
- **Wire**: `PUT /analyzer/{analyzerName}/archive-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.CreateArchiveRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.CreateArchiveRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `body` | `body` | `AnalyzerArchiveRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyzerArchiveRuleRequest` | `analyzerArchiveRuleRequestSchema` | `src/models/analyzer-archive-rule-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAnalyzer

- **Signature**: `deleteAnalyzer(request: Analyzer.DeleteAnalyzerRequest, options?: RequestOptions): ApiPromise<string, Analyzer.DeleteAnalyzerError>`
- **Wire**: `DELETE /analyzer/{analyzerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.DeleteAnalyzerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.DeleteAnalyzerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteArchiveRule

- **Signature**: `deleteArchiveRule(request: Analyzer.DeleteArchiveRuleRequest, options?: RequestOptions): ApiPromise<string, Analyzer.DeleteArchiveRuleError>`
- **Wire**: `DELETE /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.DeleteArchiveRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.DeleteArchiveRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `ruleName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAnalyzer

- **Signature**: `getAnalyzer(request: Analyzer.GetAnalyzerRequest, options?: RequestOptions): ApiPromise<GetAnalyzerResponse, Analyzer.GetAnalyzerError>`
- **Wire**: `GET /analyzer/{analyzerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnalyzerResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.GetAnalyzerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.GetAnalyzerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnalyzerResponse` | `getAnalyzerResponseSchema` | `src/models/get-analyzer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getArchiveRule

- **Signature**: `getArchiveRule(request: Analyzer.GetArchiveRuleRequest, options?: RequestOptions): ApiPromise<GetArchiveRuleResponse, Analyzer.GetArchiveRuleError>`
- **Wire**: `GET /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetArchiveRuleResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.GetArchiveRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.GetArchiveRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `ruleName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetArchiveRuleResponse` | `getArchiveRuleResponseSchema` | `src/models/get-archive-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFindingsStatistics

- **Signature**: `getFindingsStatistics(request?: Analyzer.GetFindingsStatisticsRequest, options?: RequestOptions): ApiPromise<GetFindingsStatisticsResponse, Analyzer.GetFindingsStatisticsError>`
- **Wire**: `POST /analyzer/findings/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsStatisticsResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.GetFindingsStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.GetFindingsStatisticsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AnalyzerFindingsStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyzerFindingsStatisticsRequest` | `analyzerFindingsStatisticsRequestSchema` | `src/models/analyzer-findings-statistics-request.ts` |
| `GetFindingsStatisticsResponse` | `getFindingsStatisticsResponseSchema` | `src/models/get-findings-statistics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnalyzers

- **Signature**: `listAnalyzers(request?: Analyzer.ListAnalyzersRequest, options?: RequestOptions): ApiPromise<ListAnalyzersResponse, Analyzer.ListAnalyzersError>`
- **Wire**: `GET /analyzer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAnalyzersResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.ListAnalyzersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.ListAnalyzersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `type` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAnalyzersResponse` | `listAnalyzersResponseSchema` | `src/models/list-analyzers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listArchiveRules

- **Signature**: `listArchiveRules(request: Analyzer.ListArchiveRulesRequest, options?: RequestOptions): ApiPromise<ListArchiveRulesResponse, Analyzer.ListArchiveRulesError>`
- **Wire**: `GET /analyzer/{analyzerName}/archive-rule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListArchiveRulesResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.ListArchiveRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.ListArchiveRulesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListArchiveRulesResponse` | `listArchiveRulesResponseSchema` | `src/models/list-archive-rules-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAnalyzer

- **Signature**: `updateAnalyzer(request: Analyzer.UpdateAnalyzerRequest, options?: RequestOptions): ApiPromise<UpdateAnalyzerResponse, Analyzer.UpdateAnalyzerError>`
- **Wire**: `PUT /analyzer/{analyzerName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAnalyzerResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.UpdateAnalyzerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.UpdateAnalyzerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `body` | `body` | `UpdateAnalyzerResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateAnalyzerResponse` | `updateAnalyzerResponseSchema` | `src/models/update-analyzer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateArchiveRule

- **Signature**: `updateArchiveRule(request: Analyzer.UpdateArchiveRuleRequest, options?: RequestOptions): ApiPromise<string, Analyzer.UpdateArchiveRuleError>`
- **Wire**: `PUT /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Analyzer.UpdateArchiveRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analyzer.UpdateArchiveRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerName` | `path` | `string` | yes |
| `ruleName` | `path` | `string` | yes |
| `body` | `body` | `AnalyzerArchiveRuleRequestUpdateArchiveRule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyzerArchiveRuleRequestUpdateArchiveRule` | `analyzerArchiveRuleRequestUpdateArchiveRuleSchema` | `src/models/analyzer-archive-rule-request-update-archive-rule.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

