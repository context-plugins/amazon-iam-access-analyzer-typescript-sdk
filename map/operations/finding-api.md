<!-- Generated file — do not edit; regenerated with the SDK. -->

# FindingApi — operations

Accessor: `client.findingApi` · Source: `src/resources/finding-api.ts` · 3 operations · Request and error types: namespace `FindingApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFinding

- **Signature**: `getFinding(request: FindingApi.GetFindingRequest, options?: RequestOptions): ApiPromise<GetFindingResponse, FindingApi.GetFindingError>`
- **Wire**: `GET /finding/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFindingResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `FindingApi.GetFindingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FindingApi.GetFindingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `analyzerArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFindingResponse` | `getFindingResponseSchema` | `src/models/get-finding-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFindings

- **Signature**: `listFindings(request?: FindingApi.ListFindingsRequest, options?: RequestOptions): ApiPromise<ListFindingsResponse, FindingApi.ListFindingsError>`
- **Wire**: `POST /finding`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingsResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `FindingApi.ListFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FindingApi.ListFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingRequest` | `findingRequestSchema` | `src/models/finding-request.ts` |
| `ListFindingsResponse` | `listFindingsResponseSchema` | `src/models/list-findings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateFindings

- **Signature**: `updateFindings(request?: FindingApi.UpdateFindingsRequest, options?: RequestOptions): ApiPromise<string, FindingApi.UpdateFindingsError>`
- **Wire**: `PUT /finding`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `FindingApi.UpdateFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FindingApi.UpdateFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingRequestUpdateFindings` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingRequestUpdateFindings` | `findingRequestUpdateFindingsSchema` | `src/models/finding-request-update-findings.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

