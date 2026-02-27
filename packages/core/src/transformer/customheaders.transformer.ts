import { UnifiedChatRequest } from "../types/llm";
import { Transformer, TransformerOptions } from "../types/transformer";

export interface CustomHeadersOptions extends TransformerOptions {
  [key: string]: string;
}

/**
 * CustomHeadersTransformer - Inject custom HTTP headers into API requests
 *
 * This transformer allows adding custom headers to requests sent to LLM providers.
 * Useful for:
 * - Custom authentication headers
 * - Rate limiting headers
 * - Provider-specific headers
 * - Custom metadata headers
 *
 * @example
 * ```typescript
 * const transformer = new CustomHeadersTransformer({
 *   "X-Custom-Header": "value",
 *   "X-Request-ID": "12345"
 * });
 * ```
 */
export class CustomHeadersTransformer implements Transformer {
  static TransformerName = "customheaders";

  constructor(private readonly options: CustomHeadersOptions = {}) {}

  /**
   * Transform request by adding custom headers to config
   * @param request - The unified chat request (unchanged)
   * @returns Object with body and config containing custom headers
   */
  async transformRequestIn(
    request: UnifiedChatRequest
  ): Promise<{ body: UnifiedChatRequest; config: { headers: Record<string, string> } }> {
    return {
      body: request,
      config: {
        headers: { ...this.options },
      },
    };
  }
}
