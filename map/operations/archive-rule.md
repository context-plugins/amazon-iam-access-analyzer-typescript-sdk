<!-- Generated file — do not edit; regenerated with the SDK. -->

# ArchiveRule — operations

Accessor: `client.archiveRule` · Source: `src/resources/archive-rule.ts` · 6 operations · Request and error types: namespace `ArchiveRule`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### applyArchiveRule

- **Signature**: `applyArchiveRule(request?: ArchiveRule.ApplyArchiveRuleRequest, options?: RequestOptions): ApiPromise<string, ArchiveRule.ApplyArchiveRuleError>`
- **Wire**: `PUT /archive-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.ApplyArchiveRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.ApplyArchiveRuleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ArchiveRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ArchiveRuleRequest` | `archiveRuleRequestSchema` | `src/models/archive-rule-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createArchiveRule2

- **Signature**: `createArchiveRule2(request: ArchiveRule.CreateArchiveRule2Request, options?: RequestOptions): ApiPromise<string, ArchiveRule.CreateArchiveRule2Error>`
- **Wire**: `PUT /analyzer/{analyzerName}/archive-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.CreateArchiveRule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.CreateArchiveRule2Request` (2):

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

### deleteArchiveRule2

- **Signature**: `deleteArchiveRule2(request: ArchiveRule.DeleteArchiveRule2Request, options?: RequestOptions): ApiPromise<string, ArchiveRule.DeleteArchiveRule2Error>`
- **Wire**: `DELETE /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.DeleteArchiveRule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.DeleteArchiveRule2Request` (3):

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

### getArchiveRule2

- **Signature**: `getArchiveRule2(request: ArchiveRule.GetArchiveRule2Request, options?: RequestOptions): ApiPromise<GetArchiveRuleResponse, ArchiveRule.GetArchiveRule2Error>`
- **Wire**: `GET /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetArchiveRuleResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.GetArchiveRule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.GetArchiveRule2Request` (2):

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

### listArchiveRules2

- **Signature**: `listArchiveRules2(request: ArchiveRule.ListArchiveRules2Request, options?: RequestOptions): ApiPromise<ListArchiveRulesResponse, ArchiveRule.ListArchiveRules2Error>`
- **Wire**: `GET /analyzer/{analyzerName}/archive-rule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListArchiveRulesResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.ListArchiveRules2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.ListArchiveRules2Request` (3):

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

### updateArchiveRule2

- **Signature**: `updateArchiveRule2(request: ArchiveRule.UpdateArchiveRule2Request, options?: RequestOptions): ApiPromise<string, ArchiveRule.UpdateArchiveRule2Error>`
- **Wire**: `PUT /analyzer/{analyzerName}/archive-rule/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `ArchiveRule.UpdateArchiveRule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArchiveRule.UpdateArchiveRule2Request` (3):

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

