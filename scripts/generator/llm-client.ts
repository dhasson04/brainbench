// LlmClient interface lets the generator's deterministic pieces (matrix,
// slug, prompt assembly, writer) be tested without API spend. The mock
// records every call so tests can assert on prompts; the real client wraps
// @anthropic-ai/sdk and is exercised by an env-gated integration test.

import Anthropic from "@anthropic-ai/sdk";

export type LlmCallInput = {
	systemPrompt: string;
	userPrompt: string;
};

export interface LlmClient {
	generate(input: LlmCallInput): Promise<string>;
}

export class MockLlmClient implements LlmClient {
	readonly calls: LlmCallInput[] = [];

	constructor(private readonly responder: (input: LlmCallInput) => string) {}

	async generate(input: LlmCallInput): Promise<string> {
		this.calls.push(input);
		return this.responder(input);
	}
}

export type AnthropicLlmClientOptions = {
	apiKey?: string;
	model?: string;
	maxTokens?: number;
};

export class AnthropicLlmClient implements LlmClient {
	private readonly client: Anthropic;
	private readonly model: string;
	private readonly maxTokens: number;

	constructor(opts: AnthropicLlmClientOptions = {}) {
		this.client = new Anthropic({ apiKey: opts.apiKey ?? process.env.ANTHROPIC_API_KEY });
		this.model = opts.model ?? "claude-sonnet-4-6";
		this.maxTokens = opts.maxTokens ?? 4096;
	}

	async generate(input: LlmCallInput): Promise<string> {
		const response = await this.client.messages.create({
			model: this.model,
			max_tokens: this.maxTokens,
			system: input.systemPrompt,
			messages: [{ role: "user", content: input.userPrompt }],
		});
		const block = response.content[0];
		if (!block || block.type !== "text") {
			throw new Error(`Expected text block, got ${block?.type ?? "nothing"}`);
		}
		return block.text;
	}
}
