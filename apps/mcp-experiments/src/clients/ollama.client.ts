import { Tool } from '@modelcontextprotocol/client';
import { ChatResponse, Message, Ollama, Tool as OllamaTool } from 'ollama';
import { McpClient } from './mcp.client.js';

export type ToolExecutionMetric = {
  toolName: string;
  executionTimeMs: number;
  success: boolean;
};

export type ExperimentMetrics = {
  latencyMs: number;

  promptTokens: number;
  outputTokens: number;
  totalTokens: number;

  promptEvalMs: number;
  generationMs: number;
  ollamaTotalDurationMs: number;
  modelLoadMs: number;

  callsRequested: number;
  callsExecuted: number;
  callsFailed: number;
  toolExecutionMs: number;

  toolExecutions: ToolExecutionMetric[];
  modelRequests: number;
};

export class OllamaClient {
  private readonly ollama: Ollama;

  constructor(
    private readonly model: string,
    private readonly mcpClient: McpClient,
    host: string,
  ) {
    this.ollama = new Ollama({ host });
  }

  async chat(
    messages: string | string[],
    tools: Tool[] = [],
    maxRounds: number = 10,
  ) {
    const ollamaTools = tools.map(
      (tool): OllamaTool => ({
        type: 'function',
        function: {
          name: tool.name,
          description: tool.description,
          parameters: tool.inputSchema as unknown as NonNullable<
            OllamaTool['function']['parameters']
          >,
        },
      }),
    );

    const history: Message[] = this.toMessages(messages);

    const toolCalls: {
      name: string;
      arguments: Record<string, unknown>;
    }[] = [];

    const metrics: ExperimentMetrics = {
      latencyMs: 0,

      promptTokens: 0,
      outputTokens: 0,
      totalTokens: 0,

      promptEvalMs: 0,
      generationMs: 0,
      ollamaTotalDurationMs: 0,
      modelLoadMs: 0,

      callsRequested: 0,
      callsExecuted: 0,
      callsFailed: 0,
      toolExecutionMs: 0,

      toolExecutions: [],
      modelRequests: 0,
    };

    const start = performance.now();
    let response: ChatResponse;
    let finalResponse: ChatResponse | undefined;
    let executionFailed = false;

    try {
      for (let round = 0; round <= maxRounds; round++) {
        if (executionFailed) break;
        console.log(`\nSending request to Ollama (round ${round + 1})...`);

        response = await this.ollama.chat({
          model: this.model,
          messages: history,
          tools: ollamaTools,
          stream: false,
          options: { temperature: 0 },
        });

        this.accumulateMetrics(response, metrics);

        history.push(response.message);

        const calls = response.message.tool_calls ?? [];

        toolCalls.push(
          ...calls.map((call) => ({
            name: call.function.name,
            arguments: call.function.arguments as Record<string, unknown>,
          })),
        );

        if (calls.length === 0) {
          finalResponse = response;
          break;
        }

        if (round === maxRounds) {
          throw new Error(`limit of ${maxRounds} rounds reached`);
        }

        for (const call of calls) {
          const toolName = call.function.name;
          const args = call.function.arguments as Record<string, unknown>;

          metrics.callsRequested++;

          const toolStart = performance.now();
          try {
            console.log(`Executing tool: ${toolName}`);
            console.log('Arguments:', args);

            const result = await this.mcpClient.callTool(toolName, args ?? {});

            console.log(`Tool result: ${toolName}`);
            console.dir(result, { depth: null });

            const executionTimeMs = performance.now() - toolStart;

            metrics.callsExecuted++;
            metrics.toolExecutionMs += executionTimeMs;

            if (result.isError) {
              const errorMessage = result.content
                .map((item) => (item.type === 'text' ? item.text : ''))
                .filter(Boolean)
                .join('\n');

              console.error(`Tool execution failed: ${toolName}`);
              console.error(errorMessage);
              executionFailed = true;

              throw new Error(`Tool ${toolName} failed: ${errorMessage}`);
            }

            metrics.toolExecutions.push({
              toolName,
              executionTimeMs,
              success: !result.isError,
            });

            history.push({
              role: 'tool',
              tool_name: toolName,
              content: JSON.stringify(result),
            });
          } catch (error) {
            const executionTimeMs = performance.now() - toolStart;

            metrics.callsExecuted++;
            metrics.callsFailed++;
            metrics.toolExecutionMs += executionTimeMs;

            metrics.toolExecutions.push({
              toolName,
              executionTimeMs,
              success: false,
            });

            history.push({
              role: 'tool',
              tool_name: toolName,
              content: JSON.stringify({
                error: error instanceof Error ? error.message : String(error),
              }),
            });
          }
        }
      }
    } finally {
      metrics.latencyMs = performance.now() - start;
      metrics.totalTokens = metrics.promptTokens + metrics.outputTokens;
    }

    return {
      response: finalResponse,
      history,
      toolCalls,
      metrics: this.formatMetrics(metrics),
    };
  }

  private toMessages(messages: string | string[]): Message[] {
    return Array.isArray(messages)
      ? messages.map((message) => ({
          role: 'user',
          content: message,
        }))
      : [{ role: 'user', content: messages }];
  }

  private accumulateMetrics(
    response: ChatResponse,
    metrics: ExperimentMetrics,
  ) {
    metrics.modelRequests++;

    metrics.promptTokens += response.prompt_eval_count ?? 0;
    metrics.outputTokens += response.eval_count ?? 0;

    metrics.promptEvalMs += (response.prompt_eval_duration ?? 0) / 1_000_000;

    metrics.generationMs += (response.eval_duration ?? 0) / 1_000_000;

    metrics.ollamaTotalDurationMs += (response.total_duration ?? 0) / 1_000_000;

    metrics.modelLoadMs += (response.load_duration ?? 0) / 1_000_000;
  }

  private formatMetrics(metrics: ExperimentMetrics) {
    const round = (num: number) => Number(num.toFixed(2));

    const tokensPerSecond =
      metrics.generationMs > 0
        ? metrics.outputTokens / (metrics.generationMs / 1000)
        : 0;

    const successRate =
      metrics.callsExecuted > 0
        ? ((metrics.callsExecuted - metrics.callsFailed) /
            metrics.callsExecuted) *
          100
        : 0;

    const averageExecutionMs =
      metrics.callsExecuted > 0
        ? metrics.toolExecutionMs / metrics.callsExecuted
        : 0;

    return {
      latency: {
        totalMs: round(metrics.latencyMs),
        ollamaTotalMs: round(metrics.ollamaTotalDurationMs),
        toolExecutionMs: round(metrics.toolExecutionMs),
      },

      tokens: {
        input: metrics.promptTokens,
        output: metrics.outputTokens,
        total: metrics.totalTokens,
        tokensPerSecond: round(tokensPerSecond),
      },

      ollama: {
        promptEvalMs: round(metrics.promptEvalMs),
        generationMs: round(metrics.generationMs),
        modelLoadMs: round(metrics.modelLoadMs),
        requests: metrics.modelRequests,
      },

      tools: {
        callsRequested: metrics.callsRequested,
        callsExecuted: metrics.callsExecuted,
        callsFailed: metrics.callsFailed,
        successRate: round(successRate),
        averageExecutionMs: round(averageExecutionMs),

        executions: metrics.toolExecutions.map((execution) => ({
          ...execution,
          executionTimeMs: round(execution.executionTimeMs),
        })),
      },
    };
  }
}
