# Reference

> Source: [AmazonIamAccessAnalyzerClient](src/client.ts)

## AccessPreviewApi

> Source: [AccessPreviewApi](src/resources/access-preview-api.ts)

<details>
<summary><code>createAccessPreview(request?: AccessPreviewApi.CreateAccessPreviewRequest, options?: RequestOptions): ApiPromise&lt;CreateAccessPreviewResponse, AccessPreviewApi.CreateAccessPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an access preview that allows you to preview IAM Access Analyzer findings for your resource before deploying resource permissions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPreviewApi.createAccessPreview();
  // TODO: Handle 'response' of type CreateAccessPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPreviewApi.CreateAccessPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPreviewApi.createAccessPreview().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAccessPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccessPreviewRequest](src/models/access-preview-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPreviewApi.createAccessPreview(request)`

- **OnSuccess**: <code>[CreateAccessPreviewResponse](src/models/create-access-preview-response.ts)</code>
- **OnError**: throws <code>[AccessPreviewApi.CreateAccessPreviewError](src/resources/access-preview-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPreviewApi.createAccessPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAccessPreviewResponse, AccessPreviewApi.CreateAccessPreviewError&gt;</code>, with `result.value` of type <code>[CreateAccessPreviewResponse](src/models/create-access-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPreview(request: AccessPreviewApi.GetAccessPreviewRequest, options?: RequestOptions): ApiPromise&lt;GetAccessPreviewResponse, AccessPreviewApi.GetAccessPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an access preview for the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPreviewApi.getAccessPreview({
    accessPreviewId: "some example string",
    analyzerArn: "some example string",
  });
  // TODO: Handle 'response' of type GetAccessPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPreviewApi.GetAccessPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPreviewApi
  .getAccessPreview({ accessPreviewId: "some example string", analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAccessPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPreviewId</code> | <code>string</code> | The unique ID for the access preview. |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer used to generate the access preview. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPreviewApi.getAccessPreview(request)`

- **OnSuccess**: <code>[GetAccessPreviewResponse](src/models/get-access-preview-response.ts)</code>
- **OnError**: throws <code>[AccessPreviewApi.GetAccessPreviewError](src/resources/access-preview-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPreviewApi.getAccessPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAccessPreviewResponse, AccessPreviewApi.GetAccessPreviewError&gt;</code>, with `result.value` of type <code>[GetAccessPreviewResponse](src/models/get-access-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessPreviewFindings(request: AccessPreviewApi.ListAccessPreviewFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListAccessPreviewFindingsResponse, AccessPreviewApi.ListAccessPreviewFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of access preview findings generated by the specified access preview.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPreviewApi.listAccessPreviewFindings({
    accessPreviewId: "some example string",
  });
  // TODO: Handle 'response' of type ListAccessPreviewFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPreviewApi.ListAccessPreviewFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPreviewApi
  .listAccessPreviewFindings({ accessPreviewId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccessPreviewFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPreviewId</code> | <code>string</code> | The unique ID for the access preview. |
| <code>body?</code> | <code>[AccessPreviewRequestListAccessPreviewFindings](src/models/access-preview-request-list-access-preview-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPreviewApi.listAccessPreviewFindings(request)`

- **OnSuccess**: <code>[ListAccessPreviewFindingsResponse](src/models/list-access-preview-findings-response.ts)</code>
- **OnError**: throws <code>[AccessPreviewApi.ListAccessPreviewFindingsError](src/resources/access-preview-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPreviewApi.listAccessPreviewFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccessPreviewFindingsResponse, AccessPreviewApi.ListAccessPreviewFindingsError&gt;</code>, with `result.value` of type <code>[ListAccessPreviewFindingsResponse](src/models/list-access-preview-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessPreviews(request: AccessPreviewApi.ListAccessPreviewsRequest, options?: RequestOptions): ApiPromise&lt;ListAccessPreviewsResponse, AccessPreviewApi.ListAccessPreviewsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of access previews for the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPreviewApi.listAccessPreviews({ analyzerArn: "some example string" });
  // TODO: Handle 'response' of type ListAccessPreviewsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPreviewApi.ListAccessPreviewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPreviewApi
  .listAccessPreviews({ analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccessPreviewsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer used to generate the access preview. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPreviewApi.listAccessPreviews(request)`

- **OnSuccess**: <code>[ListAccessPreviewsResponse](src/models/list-access-previews-response.ts)</code>
- **OnError**: throws <code>[AccessPreviewApi.ListAccessPreviewsError](src/resources/access-preview-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPreviewApi.listAccessPreviews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccessPreviewsResponse, AccessPreviewApi.ListAccessPreviewsError&gt;</code>, with `result.value` of type <code>[ListAccessPreviewsResponse](src/models/list-access-previews-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnalyzedResourceApi

> Source: [AnalyzedResourceApi](src/resources/analyzed-resource-api.ts)

<details>
<summary><code>getAnalyzedResource(request: AnalyzedResourceApi.GetAnalyzedResourceRequest, options?: RequestOptions): ApiPromise&lt;GetAnalyzedResourceResponse, AnalyzedResourceApi.GetAnalyzedResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a resource that was analyzed. This action is supported only for external access analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzedResourceApi.getAnalyzedResource({
    analyzerArn: "some example string",
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type GetAnalyzedResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type AnalyzedResourceApi.GetAnalyzedResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzedResourceApi
  .getAnalyzedResource({ analyzerArn: "some example string", resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnalyzedResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer to retrieve information from. |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzedResourceApi.getAnalyzedResource(request)`

- **OnSuccess**: <code>[GetAnalyzedResourceResponse](src/models/get-analyzed-resource-response.ts)</code>
- **OnError**: throws <code>[AnalyzedResourceApi.GetAnalyzedResourceError](src/resources/analyzed-resource-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzedResourceApi.getAnalyzedResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnalyzedResourceResponse, AnalyzedResourceApi.GetAnalyzedResourceError&gt;</code>, with `result.value` of type <code>[GetAnalyzedResourceResponse](src/models/get-analyzed-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnalyzedResources(request?: AnalyzedResourceApi.ListAnalyzedResourcesRequest, options?: RequestOptions): ApiPromise&lt;ListAnalyzedResourcesResponse, AnalyzedResourceApi.ListAnalyzedResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzedResourceApi.listAnalyzedResources();
  // TODO: Handle 'response' of type ListAnalyzedResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type AnalyzedResourceApi.ListAnalyzedResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzedResourceApi.listAnalyzedResources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnalyzedResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AnalyzedResourceRequest](src/models/analyzed-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzedResourceApi.listAnalyzedResources(request)`

- **OnSuccess**: <code>[ListAnalyzedResourcesResponse](src/models/list-analyzed-resources-response.ts)</code>
- **OnError**: throws <code>[AnalyzedResourceApi.ListAnalyzedResourcesError](src/resources/analyzed-resource-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzedResourceApi.listAnalyzedResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnalyzedResourcesResponse, AnalyzedResourceApi.ListAnalyzedResourcesError&gt;</code>, with `result.value` of type <code>[ListAnalyzedResourcesResponse](src/models/list-analyzed-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Analyzer

> Source: [Analyzer](src/resources/analyzer.ts)

<details>
<summary><code>createAnalyzer(request?: Analyzer.CreateAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;CreateAnalyzerResponse, Analyzer.CreateAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an analyzer for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.createAnalyzer();
  // TODO: Handle 'response' of type CreateAnalyzerResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.CreateAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.createAnalyzer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAnalyzerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AnalyzerRequest](src/models/analyzer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.createAnalyzer(request)`

- **OnSuccess**: <code>[CreateAnalyzerResponse](src/models/create-analyzer-response.ts)</code>
- **OnError**: throws <code>[Analyzer.CreateAnalyzerError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.createAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAnalyzerResponse, Analyzer.CreateAnalyzerError&gt;</code>, with `result.value` of type <code>[CreateAnalyzerResponse](src/models/create-analyzer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createArchiveRule(request: Analyzer.CreateArchiveRuleRequest, options?: RequestOptions): ApiPromise&lt;string, Analyzer.CreateArchiveRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule. To learn about filter keys that you can use to create an archive rule, see IAM Access Analyzer filter keys in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.createArchiveRule({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.CreateArchiveRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.createArchiveRule({ analyzerName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the created analyzer. |
| <code>body?</code> | <code>[AnalyzerArchiveRuleRequest](src/models/analyzer-archive-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.createArchiveRule(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Analyzer.CreateArchiveRuleError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.createArchiveRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Analyzer.CreateArchiveRuleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnalyzer(request: Analyzer.DeleteAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;string, Analyzer.DeleteAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.deleteAnalyzer({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.DeleteAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.deleteAnalyzer({ analyzerName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to delete. |
| <code>clientToken?</code> | <code>string</code> | A client token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.deleteAnalyzer(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Analyzer.DeleteAnalyzerError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.deleteAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Analyzer.DeleteAnalyzerError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteArchiveRule(request: Analyzer.DeleteArchiveRuleRequest, options?: RequestOptions): ApiPromise&lt;string, Analyzer.DeleteArchiveRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified archive rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.deleteArchiveRule({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.DeleteArchiveRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer
  .deleteArchiveRule({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer that associated with the archive rule to delete. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to delete. |
| <code>clientToken?</code> | <code>string</code> | A client token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.deleteArchiveRule(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Analyzer.DeleteArchiveRuleError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.deleteArchiveRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Analyzer.DeleteArchiveRuleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnalyzer(request: Analyzer.GetAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;GetAnalyzerResponse, Analyzer.GetAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.getAnalyzer({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type GetAnalyzerResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.GetAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.getAnalyzer({ analyzerName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnalyzerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.getAnalyzer(request)`

- **OnSuccess**: <code>[GetAnalyzerResponse](src/models/get-analyzer-response.ts)</code>
- **OnError**: throws <code>[Analyzer.GetAnalyzerError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.getAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnalyzerResponse, Analyzer.GetAnalyzerError&gt;</code>, with `result.value` of type <code>[GetAnalyzerResponse](src/models/get-analyzer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getArchiveRule(request: Analyzer.GetArchiveRuleRequest, options?: RequestOptions): ApiPromise&lt;GetArchiveRuleResponse, Analyzer.GetArchiveRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an archive rule. To learn about filter keys that you can use to create an archive rule, see IAM Access Analyzer filter keys in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.getArchiveRule({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type GetArchiveRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.GetArchiveRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer
  .getArchiveRule({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetArchiveRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to retrieve rules from. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.getArchiveRule(request)`

- **OnSuccess**: <code>[GetArchiveRuleResponse](src/models/get-archive-rule-response.ts)</code>
- **OnError**: throws <code>[Analyzer.GetArchiveRuleError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.getArchiveRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetArchiveRuleResponse, Analyzer.GetArchiveRuleError&gt;</code>, with `result.value` of type <code>[GetArchiveRuleResponse](src/models/get-archive-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsStatistics(request?: Analyzer.GetFindingsStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsStatisticsResponse, Analyzer.GetFindingsStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of aggregated finding statistics for an external access or unused access analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.getFindingsStatistics();
  // TODO: Handle 'response' of type GetFindingsStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.GetFindingsStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.getFindingsStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AnalyzerFindingsStatisticsRequest](src/models/analyzer-findings-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.getFindingsStatistics(request)`

- **OnSuccess**: <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: throws <code>[Analyzer.GetFindingsStatisticsError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.getFindingsStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsStatisticsResponse, Analyzer.GetFindingsStatisticsError&gt;</code>, with `result.value` of type <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnalyzers(request?: Analyzer.ListAnalyzersRequest, options?: RequestOptions): ApiPromise&lt;ListAnalyzersResponse, Analyzer.ListAnalyzersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.listAnalyzers();
  // TODO: Handle 'response' of type ListAnalyzersResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.ListAnalyzersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.listAnalyzers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnalyzersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>type?</code> | <code>string</code> | The type of analyzer. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.listAnalyzers(request)`

- **OnSuccess**: <code>[ListAnalyzersResponse](src/models/list-analyzers-response.ts)</code>
- **OnError**: throws <code>[Analyzer.ListAnalyzersError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.listAnalyzers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnalyzersResponse, Analyzer.ListAnalyzersError&gt;</code>, with `result.value` of type <code>[ListAnalyzersResponse](src/models/list-analyzers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listArchiveRules(request: Analyzer.ListArchiveRulesRequest, options?: RequestOptions): ApiPromise&lt;ListArchiveRulesResponse, Analyzer.ListArchiveRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of archive rules created for the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.listArchiveRules({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type ListArchiveRulesResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.ListArchiveRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.listArchiveRules({ analyzerName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListArchiveRulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to retrieve rules from. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.listArchiveRules(request)`

- **OnSuccess**: <code>[ListArchiveRulesResponse](src/models/list-archive-rules-response.ts)</code>
- **OnError**: throws <code>[Analyzer.ListArchiveRulesError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.listArchiveRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListArchiveRulesResponse, Analyzer.ListArchiveRulesError&gt;</code>, with `result.value` of type <code>[ListArchiveRulesResponse](src/models/list-archive-rules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnalyzer(request: Analyzer.UpdateAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;UpdateAnalyzerResponse, Analyzer.UpdateAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the configuration of an existing analyzer. This action is not supported for external access analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.updateAnalyzer({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type UpdateAnalyzerResponse
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.UpdateAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer.updateAnalyzer({ analyzerName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAnalyzerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to modify. |
| <code>body?</code> | <code>[UpdateAnalyzerResponse](src/models/update-analyzer-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.updateAnalyzer(request)`

- **OnSuccess**: <code>[UpdateAnalyzerResponse](src/models/update-analyzer-response.ts)</code>
- **OnError**: throws <code>[Analyzer.UpdateAnalyzerError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.updateAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAnalyzerResponse, Analyzer.UpdateAnalyzerError&gt;</code>, with `result.value` of type <code>[UpdateAnalyzerResponse](src/models/update-analyzer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateArchiveRule(request: Analyzer.UpdateArchiveRuleRequest, options?: RequestOptions): ApiPromise&lt;string, Analyzer.UpdateArchiveRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the criteria and values for the specified archive rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analyzer.updateArchiveRule({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Analyzer.UpdateArchiveRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analyzer
  .updateArchiveRule({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to update the archive rules for. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to update. |
| <code>body?</code> | <code>[AnalyzerArchiveRuleRequestUpdateArchiveRule](src/models/analyzer-archive-rule-request-update-archive-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analyzer.updateArchiveRule(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Analyzer.UpdateArchiveRuleError](src/resources/analyzer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analyzer.updateArchiveRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Analyzer.UpdateArchiveRuleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ArchiveRule

> Source: [ArchiveRule](src/resources/archive-rule.ts)

<details>
<summary><code>applyArchiveRule(request?: ArchiveRule.ApplyArchiveRuleRequest, options?: RequestOptions): ApiPromise&lt;string, ArchiveRule.ApplyArchiveRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retroactively applies the archive rule to existing findings that meet the archive rule criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.applyArchiveRule();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.ApplyArchiveRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule.applyArchiveRule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ArchiveRuleRequest](src/models/archive-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.applyArchiveRule(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ArchiveRule.ApplyArchiveRuleError](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.applyArchiveRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ArchiveRule.ApplyArchiveRuleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createArchiveRule2(request: ArchiveRule.CreateArchiveRule2Request, options?: RequestOptions): ApiPromise&lt;string, ArchiveRule.CreateArchiveRule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule. To learn about filter keys that you can use to create an archive rule, see IAM Access Analyzer filter keys in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.createArchiveRule2({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.CreateArchiveRule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule
  .createArchiveRule2({ analyzerName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the created analyzer. |
| <code>body?</code> | <code>[AnalyzerArchiveRuleRequest](src/models/analyzer-archive-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.createArchiveRule2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ArchiveRule.CreateArchiveRule2Error](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.createArchiveRule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ArchiveRule.CreateArchiveRule2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteArchiveRule2(request: ArchiveRule.DeleteArchiveRule2Request, options?: RequestOptions): ApiPromise&lt;string, ArchiveRule.DeleteArchiveRule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified archive rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.deleteArchiveRule2({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.DeleteArchiveRule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule
  .deleteArchiveRule2({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer that associated with the archive rule to delete. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to delete. |
| <code>clientToken?</code> | <code>string</code> | A client token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.deleteArchiveRule2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ArchiveRule.DeleteArchiveRule2Error](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.deleteArchiveRule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ArchiveRule.DeleteArchiveRule2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getArchiveRule2(request: ArchiveRule.GetArchiveRule2Request, options?: RequestOptions): ApiPromise&lt;GetArchiveRuleResponse, ArchiveRule.GetArchiveRule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an archive rule. To learn about filter keys that you can use to create an archive rule, see IAM Access Analyzer filter keys in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.getArchiveRule2({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type GetArchiveRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.GetArchiveRule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule
  .getArchiveRule2({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetArchiveRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to retrieve rules from. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.getArchiveRule2(request)`

- **OnSuccess**: <code>[GetArchiveRuleResponse](src/models/get-archive-rule-response.ts)</code>
- **OnError**: throws <code>[ArchiveRule.GetArchiveRule2Error](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.getArchiveRule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetArchiveRuleResponse, ArchiveRule.GetArchiveRule2Error&gt;</code>, with `result.value` of type <code>[GetArchiveRuleResponse](src/models/get-archive-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listArchiveRules2(request: ArchiveRule.ListArchiveRules2Request, options?: RequestOptions): ApiPromise&lt;ListArchiveRulesResponse, ArchiveRule.ListArchiveRules2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of archive rules created for the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.listArchiveRules2({ analyzerName: "some example string" });
  // TODO: Handle 'response' of type ListArchiveRulesResponse
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.ListArchiveRules2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule
  .listArchiveRules2({ analyzerName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListArchiveRulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to retrieve rules from. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.listArchiveRules2(request)`

- **OnSuccess**: <code>[ListArchiveRulesResponse](src/models/list-archive-rules-response.ts)</code>
- **OnError**: throws <code>[ArchiveRule.ListArchiveRules2Error](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.listArchiveRules2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListArchiveRulesResponse, ArchiveRule.ListArchiveRules2Error&gt;</code>, with `result.value` of type <code>[ListArchiveRulesResponse](src/models/list-archive-rules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateArchiveRule2(request: ArchiveRule.UpdateArchiveRule2Request, options?: RequestOptions): ApiPromise&lt;string, ArchiveRule.UpdateArchiveRule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the criteria and values for the specified archive rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archiveRule.updateArchiveRule2({
    analyzerName: "some example string",
    ruleName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ArchiveRule.UpdateArchiveRule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archiveRule
  .updateArchiveRule2({ analyzerName: "some example string", ruleName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the analyzer to update the archive rules for. |
| <code>ruleName</code> | <code>string</code> | The name of the rule to update. |
| <code>body?</code> | <code>[AnalyzerArchiveRuleRequestUpdateArchiveRule](src/models/analyzer-archive-rule-request-update-archive-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archiveRule.updateArchiveRule2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ArchiveRule.UpdateArchiveRule2Error](src/resources/archive-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archiveRule.updateArchiveRule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ArchiveRule.UpdateArchiveRule2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FindingApi

> Source: [FindingApi](src/resources/finding-api.ts)

<details>
<summary><code>getFinding(request: FindingApi.GetFindingRequest, options?: RequestOptions): ApiPromise&lt;GetFindingResponse, FindingApi.GetFindingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action. GetFinding is supported only for external access analyzers. You must use GetFindingV2 for internal and unused access analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingApi.getFinding({
    id: "some example string",
    analyzerArn: "some example string",
  });
  // TODO: Handle 'response' of type GetFindingResponse
} catch (err) {
  // TODO: Handle 'err' of type FindingApi.GetFindingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingApi
  .getFinding({ id: "some example string", analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the finding to retrieve. |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer that generated the finding. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingApi.getFinding(request)`

- **OnSuccess**: <code>[GetFindingResponse](src/models/get-finding-response.ts)</code>
- **OnError**: throws <code>[FindingApi.GetFindingError](src/resources/finding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingApi.getFinding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingResponse, FindingApi.GetFindingError&gt;</code>, with `result.value` of type <code>[GetFindingResponse](src/models/get-finding-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindings(request?: FindingApi.ListFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListFindingsResponse, FindingApi.ListFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. To learn about filter keys that you can use to retrieve a list of findings, see IAM Access Analyzer filter keys in the IAM User Guide. ListFindings is supported only for external access analyzers. You must use ListFindingsV2 for internal and unused access analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingApi.listFindings();
  // TODO: Handle 'response' of type ListFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type FindingApi.ListFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingApi.listFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingRequest](src/models/finding-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingApi.listFindings(request)`

- **OnSuccess**: <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: throws <code>[FindingApi.ListFindingsError](src/resources/finding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingApi.listFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsResponse, FindingApi.ListFindingsError&gt;</code>, with `result.value` of type <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFindings(request?: FindingApi.UpdateFindingsRequest, options?: RequestOptions): ApiPromise&lt;string, FindingApi.UpdateFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status for the specified findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingApi.updateFindings();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type FindingApi.UpdateFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingApi.updateFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingRequestUpdateFindings](src/models/finding-request-update-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingApi.updateFindings(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[FindingApi.UpdateFindingsError](src/resources/finding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingApi.updateFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, FindingApi.UpdateFindingsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createServiceLinkedAnalyzer(request?: Operations.CreateServiceLinkedAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;CreateServiceLinkedAnalyzerResponse, Operations.CreateServiceLinkedAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a service-linked analyzer managed by an Amazon Web Services service. This operation can only be invoked by authorized Amazon Web Services services. Direct customer invocation returns AccessDeniedException. Service-linked analyzers enable Amazon Web Services services to create and manage analyzers on behalf of customers. The lifecycle of these analyzers is managed by the calling service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createServiceLinkedAnalyzer();
  // TODO: Handle 'response' of type CreateServiceLinkedAnalyzerResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateServiceLinkedAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createServiceLinkedAnalyzer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateServiceLinkedAnalyzerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ServiceLinkedAnalyzerRequest](src/models/service-linked-analyzer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createServiceLinkedAnalyzer(request)`

- **OnSuccess**: <code>[CreateServiceLinkedAnalyzerResponse](src/models/create-service-linked-analyzer-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateServiceLinkedAnalyzerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createServiceLinkedAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateServiceLinkedAnalyzerResponse, Operations.CreateServiceLinkedAnalyzerError&gt;</code>, with `result.value` of type <code>[CreateServiceLinkedAnalyzerResponse](src/models/create-service-linked-analyzer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteServiceLinkedAnalyzer(request: Operations.DeleteServiceLinkedAnalyzerRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteServiceLinkedAnalyzerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a service-linked analyzer. This operation can be invoked by both authorized Amazon Web Services services and customers. When invoked by a customer, IAM Access Analyzer performs a callback to the managing service to verify whether the analyzer is still in use and can be deleted. If the service indicates the analyzer is still in use, the deletion is rejected with ConflictException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteServiceLinkedAnalyzer({
    analyzerName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteServiceLinkedAnalyzerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteServiceLinkedAnalyzer({ analyzerName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>analyzerName</code> | <code>string</code> | The name of the service-linked analyzer to delete. Service-linked analyzer names follow the format _AccessAnalyzerFor{ServiceName}-{Id}. |
| <code>clientToken?</code> | <code>string</code> | A client token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteServiceLinkedAnalyzer(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteServiceLinkedAnalyzerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteServiceLinkedAnalyzer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteServiceLinkedAnalyzerError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateFindingRecommendation(request: Operations.GenerateFindingRecommendationRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.GenerateFindingRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a recommendation for an unused permissions finding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.generateFindingRecommendation({
    id: "some example string",
    analyzerArn: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateFindingRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateFindingRecommendation({ id: "some example string", analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique ID for the finding recommendation. |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer used to generate the finding recommendation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateFindingRecommendation(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.GenerateFindingRecommendationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateFindingRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.GenerateFindingRecommendationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingRecommendation(request: Operations.GetFindingRecommendationRequest, options?: RequestOptions): ApiPromise&lt;GetFindingRecommendationResponse, Operations.GetFindingRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a finding recommendation for the specified analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getFindingRecommendation({
    id: "some example string",
    analyzerArn: "some example string",
  });
  // TODO: Handle 'response' of type GetFindingRecommendationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFindingRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getFindingRecommendation({ id: "some example string", analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingRecommendationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique ID for the finding recommendation. |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer used to generate the finding recommendation. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFindingRecommendation(request)`

- **OnSuccess**: <code>[GetFindingRecommendationResponse](src/models/get-finding-recommendation-response.ts)</code>
- **OnError**: throws <code>[Operations.GetFindingRecommendationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFindingRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingRecommendationResponse, Operations.GetFindingRecommendationError&gt;</code>, with `result.value` of type <code>[GetFindingRecommendationResponse](src/models/get-finding-recommendation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingV2(request: Operations.GetFindingV2Request, options?: RequestOptions): ApiPromise&lt;GetFindingV2Response, Operations.GetFindingV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getFindingV2({
    id: "some example string",
    analyzerArn: "some example string",
  });
  // TODO: Handle 'response' of type GetFindingV2Response
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFindingV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getFindingV2({ id: "some example string", analyzerArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingV2Response
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the finding to retrieve. |
| <code>analyzerArn</code> | <code>string</code> | The ARN of the analyzer that generated the finding. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFindingV2(request)`

- **OnSuccess**: <code>[GetFindingV2Response](src/models/get-finding-v2-response.ts)</code>
- **OnError**: throws <code>[Operations.GetFindingV2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFindingV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingV2Response, Operations.GetFindingV2Error&gt;</code>, with `result.value` of type <code>[GetFindingV2Response](src/models/get-finding-v2-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindingsV2(request?: Operations.ListFindingsV2Request, options?: RequestOptions): ApiPromise&lt;ListFindingsV2Response, Operations.ListFindingsV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. To learn about filter keys that you can use to retrieve a list of findings, see IAM Access Analyzer filter keys in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listFindingsV2();
  // TODO: Handle 'response' of type ListFindingsV2Response
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFindingsV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listFindingsV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsV2Response
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Findingv2Request](src/models/findingv2-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFindingsV2(request)`

- **OnSuccess**: <code>[ListFindingsV2Response](src/models/list-findings-v2-response.ts)</code>
- **OnError**: throws <code>[Operations.ListFindingsV2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFindingsV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsV2Response, Operations.ListFindingsV2Error&gt;</code>, with `result.value` of type <code>[ListFindingsV2Response](src/models/list-findings-v2-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policy

> Source: [Policy](src/resources/policy.ts)

<details>
<summary><code>cancelPolicyGeneration(request: Policy.CancelPolicyGenerationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Policy.CancelPolicyGenerationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the requested policy generation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.cancelPolicyGeneration({ jobId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Policy.CancelPolicyGenerationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.cancelPolicyGeneration({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to cancel the policy generation request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.cancelPolicyGeneration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Policy.CancelPolicyGenerationError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.cancelPolicyGeneration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Policy.CancelPolicyGenerationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkAccessNotGranted(request?: Policy.CheckAccessNotGrantedRequest, options?: RequestOptions): ApiPromise&lt;CheckAccessNotGrantedResponse, Policy.CheckAccessNotGrantedError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether the specified access isn't allowed by a policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.checkAccessNotGranted({
    body: {
      policyDocument:
        '{"Version":"2012-10-17","Id":"123","Statement":[{"Sid":"AllowJohnDoe","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:user/JohnDoe"},"Action":"s3:GetObject","Resource":"*"}]}',
      access: [{ actions: ["s3:PutObject"] }],
      policyType: "RESOURCE_POLICY",
    },
  });
  // TODO: Handle 'response' of type CheckAccessNotGrantedResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.CheckAccessNotGrantedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .checkAccessNotGranted({
    body: {
      policyDocument:
        '{"Version":"2012-10-17","Id":"123","Statement":[{"Sid":"AllowJohnDoe","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:user/JohnDoe"},"Action":"s3:GetObject","Resource":"*"}]}',
      access: [{ actions: ["s3:PutObject"] }],
      policyType: "RESOURCE_POLICY",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckAccessNotGrantedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PolicyCheckAccessNotGrantedRequest](src/models/policy-check-access-not-granted-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.checkAccessNotGranted(request)`

- **OnSuccess**: <code>[CheckAccessNotGrantedResponse](src/models/check-access-not-granted-response.ts)</code>
- **OnError**: throws <code>[Policy.CheckAccessNotGrantedError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.checkAccessNotGranted(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckAccessNotGrantedResponse, Policy.CheckAccessNotGrantedError&gt;</code>, with `result.value` of type <code>[CheckAccessNotGrantedResponse](src/models/check-access-not-granted-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkNoNewAccess(request?: Policy.CheckNoNewAccessRequest, options?: RequestOptions): ApiPromise&lt;CheckNoNewAccessResponse, Policy.CheckNoNewAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether new access is allowed for an updated policy when compared to the existing policy. You can find examples for reference policies and learn how to set up and run a custom policy check for new access in the IAM Access Analyzer custom policy checks samples repository on GitHub. The reference policies in this repository are meant to be passed to the existingPolicyDocument request parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.checkNoNewAccess();
  // TODO: Handle 'response' of type CheckNoNewAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.CheckNoNewAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.checkNoNewAccess().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckNoNewAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PolicyCheckNoNewAccessRequest](src/models/policy-check-no-new-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.checkNoNewAccess(request)`

- **OnSuccess**: <code>[CheckNoNewAccessResponse](src/models/check-no-new-access-response.ts)</code>
- **OnError**: throws <code>[Policy.CheckNoNewAccessError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.checkNoNewAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckNoNewAccessResponse, Policy.CheckNoNewAccessError&gt;</code>, with `result.value` of type <code>[CheckNoNewAccessResponse](src/models/check-no-new-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkNoPublicAccess(request?: Policy.CheckNoPublicAccessRequest, options?: RequestOptions): ApiPromise&lt;CheckNoPublicAccessResponse, Policy.CheckNoPublicAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether a resource policy can grant public access to the specified resource type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.checkNoPublicAccess({
    body: {
      policyDocument:
        '{"Version":"2012-10-17","Statement":[{"Sid":"Bob","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::111122223333:user/JohnDoe"},"Action":["s3:GetObject"]}]}',
      resourceType: "AWS::S3::Bucket",
    },
  });
  // TODO: Handle 'response' of type CheckNoPublicAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.CheckNoPublicAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .checkNoPublicAccess({
    body: {
      policyDocument:
        '{"Version":"2012-10-17","Statement":[{"Sid":"Bob","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::111122223333:user/JohnDoe"},"Action":["s3:GetObject"]}]}',
      resourceType: "AWS::S3::Bucket",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckNoPublicAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PolicyCheckNoPublicAccessRequest](src/models/policy-check-no-public-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.checkNoPublicAccess(request)`

- **OnSuccess**: <code>[CheckNoPublicAccessResponse](src/models/check-no-public-access-response.ts)</code>
- **OnError**: throws <code>[Policy.CheckNoPublicAccessError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.checkNoPublicAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckNoPublicAccessResponse, Policy.CheckNoPublicAccessError&gt;</code>, with `result.value` of type <code>[CheckNoPublicAccessResponse](src/models/check-no-public-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGeneratedPolicy(request: Policy.GetGeneratedPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetGeneratedPolicyResponse, Policy.GetGeneratedPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the policy that was generated using StartPolicyGeneration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.getGeneratedPolicy({ jobId: "some example string" });
  // TODO: Handle 'response' of type GetGeneratedPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.GetGeneratedPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.getGeneratedPolicy({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGeneratedPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The JobId that is returned by the StartPolicyGeneration operation. The JobId can be used with GetGeneratedPolicy to retrieve the generated policies or used with CancelPolicyGeneration to cancel the policy generation request. |
| <code>includeResourcePlaceholders?</code> | <code>boolean</code> | The level of detail that you want to generate. You can specify whether to generate policies with placeholders for resource ARNs for actions that support resource level granularity in policies. For example, in the resource section of a policy, you can receive a placeholder such as "Resource":"arn:aws:s3:::${BucketName}" instead of "*". |
| <code>includeServiceLevelTemplate?</code> | <code>boolean</code> | The level of detail that you want to generate. You can specify whether to generate service-level policies. IAM Access Analyzer uses iam:servicelastaccessed to identify services that have been used recently to create this service-level template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.getGeneratedPolicy(request)`

- **OnSuccess**: <code>[GetGeneratedPolicyResponse](src/models/get-generated-policy-response.ts)</code>
- **OnError**: throws <code>[Policy.GetGeneratedPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.getGeneratedPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGeneratedPolicyResponse, Policy.GetGeneratedPolicyError&gt;</code>, with `result.value` of type <code>[GetGeneratedPolicyResponse](src/models/get-generated-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicyGenerations(request?: Policy.ListPolicyGenerationsRequest, options?: RequestOptions): ApiPromise&lt;ListPolicyGenerationsResponse, Policy.ListPolicyGenerationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the policy generations requested in the last seven days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.listPolicyGenerations();
  // TODO: Handle 'response' of type ListPolicyGenerationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.ListPolicyGenerationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.listPolicyGenerations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPolicyGenerationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>principalArn?</code> | <code>string</code> | The ARN of the IAM entity (user or role) for which you are generating a policy. Use this with ListGeneratedPolicies to filter the results to only include results for a specific principal. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.listPolicyGenerations(request)`

- **OnSuccess**: <code>[ListPolicyGenerationsResponse](src/models/list-policy-generations-response.ts)</code>
- **OnError**: throws <code>[Policy.ListPolicyGenerationsError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.listPolicyGenerations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPolicyGenerationsResponse, Policy.ListPolicyGenerationsError&gt;</code>, with `result.value` of type <code>[ListPolicyGenerationsResponse](src/models/list-policy-generations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPolicyGeneration(request?: Policy.StartPolicyGenerationRequest, options?: RequestOptions): ApiPromise&lt;StartPolicyGenerationResponse, Policy.StartPolicyGenerationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the policy generation request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.startPolicyGeneration();
  // TODO: Handle 'response' of type StartPolicyGenerationResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.StartPolicyGenerationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.startPolicyGeneration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartPolicyGenerationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PolicyGenerationRequest](src/models/policy-generation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.startPolicyGeneration(request)`

- **OnSuccess**: <code>[StartPolicyGenerationResponse](src/models/start-policy-generation-response.ts)</code>
- **OnError**: throws <code>[Policy.StartPolicyGenerationError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.startPolicyGeneration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartPolicyGenerationResponse, Policy.StartPolicyGenerationError&gt;</code>, with `result.value` of type <code>[StartPolicyGenerationResponse](src/models/start-policy-generation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validatePolicy(request?: Policy.ValidatePolicyRequest, options?: RequestOptions): ApiPromise&lt;ValidatePolicyResponse, Policy.ValidatePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests the validation of a policy and returns a list of findings. The findings help you identify issues and provide actionable recommendations to resolve the issue and enable you to author functional policies that meet security best practices.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.validatePolicy();
  // TODO: Handle 'response' of type ValidatePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Policy.ValidatePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.validatePolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ValidatePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used for pagination of results returned. |
| <code>body?</code> | <code>[PolicyValidationRequest](src/models/policy-validation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.validatePolicy(request)`

- **OnSuccess**: <code>[ValidatePolicyResponse](src/models/validate-policy-response.ts)</code>
- **OnError**: throws <code>[Policy.ValidatePolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.validatePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ValidatePolicyResponse, Policy.ValidatePolicyError&gt;</code>, with `result.value` of type <code>[ValidatePolicyResponse](src/models/validate-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Resource

> Source: [Resource](src/resources/resource.ts)

<details>
<summary><code>startResourceScan(request?: Resource.StartResourceScanRequest, options?: RequestOptions): ApiPromise&lt;string, Resource.StartResourceScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Immediately starts a scan of the policies applied to the specified resource. This action is supported only for external access analyzers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resource.startResourceScan();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Resource.StartResourceScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resource.startResourceScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResourceScanRequest](src/models/resource-scan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resource.startResourceScan(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Resource.StartResourceScanError](src/resources/resource.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resource.startResourceScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Resource.StartResourceScanError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of tags applied to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to retrieve tags from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a tag to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to add the tag to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to remove the tag from. |
| <code>tagKeys</code> | <code>string[]</code> | The key for the tag to add. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamAccessAnalyzerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

