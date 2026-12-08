import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessPreviewApi } from "./resources/access-preview-api.js";
import { AnalyzedResourceApi } from "./resources/analyzed-resource-api.js";
import { Analyzer } from "./resources/analyzer.js";
import { ArchiveRule } from "./resources/archive-rule.js";
import { FindingApi } from "./resources/finding-api.js";
import { Operations } from "./resources/operations.js";
import { Policy } from "./resources/policy.js";
import { Resource } from "./resources/resource.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Access Analyzer. 4 operation(s).
 */
export class AmazonIamAccessAnalyzerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessPreviewApi?: AccessPreviewApi;
  #analyzedResourceApi?: AnalyzedResourceApi;
  #analyzer?: Analyzer;
  #archiveRule?: ArchiveRule;
  #findingApi?: FindingApi;
  #operations?: Operations;
  #policy?: Policy;
  #resource?: Resource;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IAM_ACCESS_ANALYZER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIamAccessAnalyzerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessPreviewApi(): AccessPreviewApi {
    return (this.#accessPreviewApi ??= new AccessPreviewApi(this.#rawClient, this.#servers, this.#auth));
  }

  get analyzedResourceApi(): AnalyzedResourceApi {
    return (this.#analyzedResourceApi ??= new AnalyzedResourceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get analyzer(): Analyzer {
    return (this.#analyzer ??= new Analyzer(this.#rawClient, this.#servers, this.#auth));
  }

  get archiveRule(): ArchiveRule {
    return (this.#archiveRule ??= new ArchiveRule(this.#rawClient, this.#servers, this.#auth));
  }

  get findingApi(): FindingApi {
    return (this.#findingApi ??= new FindingApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policy(): Policy {
    return (this.#policy ??= new Policy(this.#rawClient, this.#servers, this.#auth));
  }

  get resource(): Resource {
    return (this.#resource ??= new Resource(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
