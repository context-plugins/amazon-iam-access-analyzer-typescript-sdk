<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnalyzedResourceApi — operations

Accessor: `client.analyzedResourceApi` · Source: `src/resources/analyzed-resource-api.ts` · 2 operations · Request and error types: namespace `AnalyzedResourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAnalyzedResource

- **Signature**: `getAnalyzedResource(request: AnalyzedResourceApi.GetAnalyzedResourceRequest, options?: RequestOptions): ApiPromise<GetAnalyzedResourceResponse, AnalyzedResourceApi.GetAnalyzedResourceError>`
- **Wire**: `GET /analyzed-resource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnalyzedResourceResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AnalyzedResourceApi.GetAnalyzedResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalyzedResourceApi.GetAnalyzedResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `analyzerArn` | `query` | `string` | yes |
| `resourceArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnalyzedResourceResponse` | `getAnalyzedResourceResponseSchema` | `src/models/get-analyzed-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnalyzedResources

- **Signature**: `listAnalyzedResources(request?: AnalyzedResourceApi.ListAnalyzedResourcesRequest, options?: RequestOptions): ApiPromise<ListAnalyzedResourcesResponse, AnalyzedResourceApi.ListAnalyzedResourcesError>`
- **Wire**: `POST /analyzed-resource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAnalyzedResourcesResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `AnalyzedResourceApi.ListAnalyzedResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalyzedResourceApi.ListAnalyzedResourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AnalyzedResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyzedResourceRequest` | `analyzedResourceRequestSchema` | `src/models/analyzed-resource-request.ts` |
| `ListAnalyzedResourcesResponse` | `listAnalyzedResourcesResponseSchema` | `src/models/list-analyzed-resources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

