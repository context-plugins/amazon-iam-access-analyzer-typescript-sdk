<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policy — operations

Accessor: `client.policy` · Source: `src/resources/policy.ts` · 8 operations · Request and error types: namespace `Policy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-access-analyzer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelPolicyGeneration

- **Signature**: `cancelPolicyGeneration(request: Policy.CancelPolicyGenerationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Policy.CancelPolicyGenerationError>`
- **Wire**: `PUT /policy/generation/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.CancelPolicyGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.CancelPolicyGenerationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### checkAccessNotGranted

- **Signature**: `checkAccessNotGranted(request?: Policy.CheckAccessNotGrantedRequest, options?: RequestOptions): ApiPromise<CheckAccessNotGrantedResponse, Policy.CheckAccessNotGrantedError>`
- **Wire**: `POST /policy/check-access-not-granted`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckAccessNotGrantedResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.CheckAccessNotGrantedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.CheckAccessNotGrantedRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PolicyCheckAccessNotGrantedRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyCheckAccessNotGrantedRequest` | `policyCheckAccessNotGrantedRequestSchema` | `src/models/policy-check-access-not-granted-request.ts` |
| `CheckAccessNotGrantedResponse` | `checkAccessNotGrantedResponseSchema` | `src/models/check-access-not-granted-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### checkNoNewAccess

- **Signature**: `checkNoNewAccess(request?: Policy.CheckNoNewAccessRequest, options?: RequestOptions): ApiPromise<CheckNoNewAccessResponse, Policy.CheckNoNewAccessError>`
- **Wire**: `POST /policy/check-no-new-access`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckNoNewAccessResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.CheckNoNewAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.CheckNoNewAccessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PolicyCheckNoNewAccessRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyCheckNoNewAccessRequest` | `policyCheckNoNewAccessRequestSchema` | `src/models/policy-check-no-new-access-request.ts` |
| `CheckNoNewAccessResponse` | `checkNoNewAccessResponseSchema` | `src/models/check-no-new-access-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### checkNoPublicAccess

- **Signature**: `checkNoPublicAccess(request?: Policy.CheckNoPublicAccessRequest, options?: RequestOptions): ApiPromise<CheckNoPublicAccessResponse, Policy.CheckNoPublicAccessError>`
- **Wire**: `POST /policy/check-no-public-access`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckNoPublicAccessResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.CheckNoPublicAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.CheckNoPublicAccessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PolicyCheckNoPublicAccessRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyCheckNoPublicAccessRequest` | `policyCheckNoPublicAccessRequestSchema` | `src/models/policy-check-no-public-access-request.ts` |
| `CheckNoPublicAccessResponse` | `checkNoPublicAccessResponseSchema` | `src/models/check-no-public-access-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### getGeneratedPolicy

- **Signature**: `getGeneratedPolicy(request: Policy.GetGeneratedPolicyRequest, options?: RequestOptions): ApiPromise<GetGeneratedPolicyResponse, Policy.GetGeneratedPolicyError>`
- **Wire**: `GET /policy/generation/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGeneratedPolicyResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.GetGeneratedPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.GetGeneratedPolicyRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `includeResourcePlaceholders` | `query` | `boolean` | no |
| `includeServiceLevelTemplate` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGeneratedPolicyResponse` | `getGeneratedPolicyResponseSchema` | `src/models/get-generated-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPolicyGenerations

- **Signature**: `listPolicyGenerations(request?: Policy.ListPolicyGenerationsRequest, options?: RequestOptions): ApiPromise<ListPolicyGenerationsResponse, Policy.ListPolicyGenerationsError>`
- **Wire**: `GET /policy/generation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyGenerationsResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.ListPolicyGenerationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.ListPolicyGenerationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `principalArn` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyGenerationsResponse` | `listPolicyGenerationsResponseSchema` | `src/models/list-policy-generations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startPolicyGeneration

- **Signature**: `startPolicyGeneration(request?: Policy.StartPolicyGenerationRequest, options?: RequestOptions): ApiPromise<StartPolicyGenerationResponse, Policy.StartPolicyGenerationError>`
- **Wire**: `PUT /policy/generation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartPolicyGenerationResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.StartPolicyGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.StartPolicyGenerationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PolicyGenerationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyGenerationRequest` | `policyGenerationRequestSchema` | `src/models/policy-generation-request.ts` |
| `StartPolicyGenerationResponse` | `startPolicyGenerationResponseSchema` | `src/models/start-policy-generation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### validatePolicy

- **Signature**: `validatePolicy(request?: Policy.ValidatePolicyRequest, options?: RequestOptions): ApiPromise<ValidatePolicyResponse, Policy.ValidatePolicyError>`
- **Wire**: `POST /policy/validation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidatePolicyResponse`
- **Error**: `AmazonIamAccessAnalyzerError` with `kind: "api"`, an instance of `Policy.ValidatePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.ValidatePolicyRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `PolicyValidationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyValidationRequest` | `policyValidationRequestSchema` | `src/models/policy-validation-request.ts` |
| `ValidatePolicyResponse` | `validatePolicyResponseSchema` | `src/models/validate-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

