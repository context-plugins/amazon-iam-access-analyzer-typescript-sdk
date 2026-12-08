<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPreviewApi — operations

Accessor: `client.accessPreviewApi` · Source: `src/resources/access-preview-api.ts` · 4 operations · Request and error types: namespace `AccessPreviewApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessPreview

- **Signature**: `createAccessPreview(request?: AccessPreviewApi.CreateAccessPreviewRequest, options?: RequestOptions): ApiPromise<CreateAccessPreviewResponse, AccessPreviewApi.CreateAccessPreviewError>`
- **Wire**: `PUT /access-preview`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAccessPreviewResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AccessPreviewApi.CreateAccessPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPreviewApi.CreateAccessPreviewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccessPreviewRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPreviewRequest` | `accessPreviewRequestSchema` | `src/models/access-preview-request.ts` |
| `CreateAccessPreviewResponse` | `createAccessPreviewResponseSchema` | `src/models/create-access-preview-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAccessPreview

- **Signature**: `getAccessPreview(request: AccessPreviewApi.GetAccessPreviewRequest, options?: RequestOptions): ApiPromise<GetAccessPreviewResponse, AccessPreviewApi.GetAccessPreviewError>`
- **Wire**: `GET /access-preview/{accessPreviewId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAccessPreviewResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AccessPreviewApi.GetAccessPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPreviewApi.GetAccessPreviewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPreviewId` | `path` | `string` | yes |
| `analyzerArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAccessPreviewResponse` | `getAccessPreviewResponseSchema` | `src/models/get-access-preview-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAccessPreviewFindings

- **Signature**: `listAccessPreviewFindings(request: AccessPreviewApi.ListAccessPreviewFindingsRequest, options?: RequestOptions): ApiPromise<ListAccessPreviewFindingsResponse, AccessPreviewApi.ListAccessPreviewFindingsError>`
- **Wire**: `POST /access-preview/{accessPreviewId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAccessPreviewFindingsResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AccessPreviewApi.ListAccessPreviewFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPreviewApi.ListAccessPreviewFindingsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPreviewId` | `path` | `string` | yes |
| `body` | `body` | `AccessPreviewRequestListAccessPreviewFindings` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPreviewRequestListAccessPreviewFindings` | `accessPreviewRequestListAccessPreviewFindingsSchema` | `src/models/access-preview-request-list-access-preview-findings.ts` |
| `ListAccessPreviewFindingsResponse` | `listAccessPreviewFindingsResponseSchema` | `src/models/list-access-preview-findings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAccessPreviews

- **Signature**: `listAccessPreviews(request: AccessPreviewApi.ListAccessPreviewsRequest, options?: RequestOptions): ApiPromise<ListAccessPreviewsResponse, AccessPreviewApi.ListAccessPreviewsError>`
- **Wire**: `GET /access-preview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccessPreviewsResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AccessPreviewApi.ListAccessPreviewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPreviewApi.ListAccessPreviewsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerArn` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAccessPreviewsResponse` | `listAccessPreviewsResponseSchema` | `src/models/list-access-previews-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

