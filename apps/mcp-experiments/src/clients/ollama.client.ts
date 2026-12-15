import { Tool } from '@modelcontextprotocol/client';
import {
  ChatResponse,
  Message,
  Ollama,
  Tool as OllamaTool,
  ToolCall,
} from 'ollama';
import { Agent, fetch as undiciFetch } from 'undici';
import { McpClient } from './mcp.client.js';
import { ExperimentMetrics } from '../types/metrics.types.js';
import { ToolExecutionError } from '../errors.js';

export class OllamaClient {
  private readonly ollama: Ollama;

  constructor(
    private readonly model: string,
    private readonly mcpClient: McpClient,
    host: string,
  ) {
    const timeoutMs = Number(process.env.OLLAMA_TIMEOUT_MS ?? 30 * 60 * 1000);

    const dispatcher = new Agent({
      headersTimeout: timeoutMs,
      bodyTimeout: timeoutMs,
    });

    this.ollama = new Ollama({
      host,
      fetch: (async (input: unknown, init: unknown) =>
        undiciFetch(input as Parameters<typeof undiciFetch>[0], {
          ...(init as Parameters<typeof undiciFetch>[1]),
          dispatcher,
        })) as unknown as typeof fetch,
    });
  }

  async chat(
    messages: string | string[],
    tools: Tool[],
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

    const availableTools = new Set(
      ollamaTools
        .map((tool) => tool.function.name)
        .filter((name): name is string => name !== undefined),
    );

    const history: Message[] = this.toMessages(messages);
    let executionError: string | undefined;

    const toolCalls: {
      name: string;
      arguments: Record<string, unknown>;
    }[] = [];

    const metrics: ExperimentMetrics = {
      latency: {
        averageToolLatencyMs: 0,
        totalDurationMs: 0,
        averageModelLatencyMs: 0,
        totalToolExecutionMs: 0,
      },
      tokens: {
        initialPromptTokens: 0,
        totalInputTokens: 0,
        totalOutputTokens: 0,
        totalTokens: 0,
      },
      model: {
        modelRequests: 0,
        totalGenerationMs: 0,
        totalPromptEvalDurationMs: 0,
        totalLoadDurationMs: 0,
        tokensPerSecond: 0,
        totalDurationMs: 0,
      },
      tools: {
        callsRequested: 0,
        executions: [],
      },
    };

    let response: ChatResponse;
    let completed = false;
    const start = performance.now();

    try {
      for (let round = 0; round < maxRounds; round++) {
        console.log(
          `\n[OLLAMA] Sending request to Ollama (round ${round + 1})...`,
        );

        if (executionError) {
          break;
        }

        response = await this.ollama.chat({
          model: this.model,
          messages: history,
          tools: ollamaTools,
          stream: false,
          think: false,
          options: { temperature: 0, num_ctx: 16384 },
        });

        if (round === 0) {
          metrics.tokens.initialPromptTokens = response.prompt_eval_count ?? 0;
        }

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
          completed = true;
          break;
        }

        metrics.tools.callsRequested += calls.length;

        try {
          await this.executeTools(calls, availableTools, metrics, history);
        } catch (error) {
          executionError =
            error instanceof Error ? error.message : String(error);
        }
      }
    } catch (error) {
      console.error('[OLLAMA] Chat execution failed:', error);

      throw error;
    } finally {
      let latency = performance.now() - start;
      metrics.latency.totalDurationMs = latency;
      console.log(
        `[OLLAMA] total elapsed time: ${(latency / 1000).toFixed(2)}s`,
      );
      metrics.tokens.totalTokens =
        metrics.tokens.totalInputTokens + metrics.tokens.totalOutputTokens;
    }

    return {
      history,
      toolCalls,
      metrics: this.formatMetrics(metrics),
      executionError,
      completed,
    };
  }

  private async executeTools(
    calls: ToolCall[],
    availableTools: Set<string>,
    metrics: ExperimentMetrics,
    history: Message[],
  ) {
    for (const call of calls) {
      const toolName = call.function.name;
      const args = call.function.arguments as Record<string, unknown>;

      const toolStart = performance.now();

      try {
        if (!availableTools.has(toolName)) {
          throw new ToolExecutionError(
            'Unknown Tool',
            `Tool "${toolName}" is not available.`,
          );
        }

        console.log(`[MCP] Executing tool: ${toolName}`);
        console.log('[MCP] Arguments:', args);

        const result = await this.mcpClient.callTool(toolName, args ?? {});

        console.log(`[MCP] Tool result: ${JSON.stringify(result, null, 2)}`);

        const executionTimeMs = performance.now() - toolStart;

        console.log(`[MCP] Tool elapsed time ${executionTimeMs}ms`);

        if (result.isError) {
          const errorMessage = result.content
            .map((item) => (item.type === 'text' ? item.text : ''))
            .filter(Boolean)
            .join('\n');

          console.error(`[MCP] Tool execution failed: ${toolName}`);
          console.error(`[MCP] Error: ${errorMessage}`);
          throw new ToolExecutionError('Tool Execution Error', errorMessage);
        }

        metrics.tools.executions.push({
          id: crypto.randomUUID(),
          arguments: args,
          toolName,
          durationMs: executionTimeMs,
          success: true,
        });

        history.push({
          role: 'tool',
          tool_name: toolName,
          content: JSON.stringify(result),
        });
      } catch (error) {
        metrics.tools.executions.push({
          id: crypto.randomUUID(),
          arguments: args,
          toolName,
          durationMs: performance.now() - toolStart,
          success: false,
          error: {
            reason:
              error instanceof ToolExecutionError
                ? error.reason
                : 'Tool Execution Error',
            message: error instanceof Error ? error.message : String(error),
          },
        });

        throw error;
      } finally {
        metrics.latency.totalToolExecutionMs += performance.now() - toolStart;
      }
    }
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
    metrics.model.modelRequests++;

    metrics.tokens.totalInputTokens += response.prompt_eval_count ?? 0;
    metrics.tokens.totalOutputTokens += response.eval_count ?? 0;

    metrics.model.totalPromptEvalDurationMs +=
      (response.prompt_eval_duration ?? 0) / 1_000_000;

    metrics.model.totalGenerationMs +=
      (response.eval_duration ?? 0) / 1_000_000;

    metrics.model.totalLoadDurationMs +=
      (response.load_duration ?? 0) / 1_000_000;

    metrics.model.totalDurationMs += (response.total_duration ?? 0) / 1_000_000;
  }

  private formatMetrics(metrics: ExperimentMetrics): ExperimentMetrics {
    const round = (num: number) => Number(num.toFixed(2));

    const tokensPerSecond =
      metrics.model.totalGenerationMs > 0
        ? metrics.tokens.totalOutputTokens /
          (metrics.model.totalGenerationMs / 1000)
        : 0;

    const executions = metrics.tools.executions;

    const averageToolLatencyMs =
      executions.length > 0
        ? metrics.latency.totalToolExecutionMs / executions.length
        : 0;
    const averageModelLatencyMs =
      metrics.model.modelRequests > 0
        ? metrics.model.totalDurationMs / metrics.model.modelRequests
        : 0;

    return {
      latency: {
        totalDurationMs: round(metrics.latency.totalDurationMs),
        averageModelLatencyMs: round(averageModelLatencyMs),
        averageToolLatencyMs: round(averageToolLatencyMs),
        totalToolExecutionMs: round(metrics.latency.totalToolExecutionMs),
      },

      tokens: metrics.tokens,

      model: {
        modelRequests: metrics.model.modelRequests,
        totalGenerationMs: round(metrics.model.totalGenerationMs),
        totalPromptEvalDurationMs: round(
          metrics.model.totalPromptEvalDurationMs,
        ),
        totalLoadDurationMs: round(metrics.model.totalLoadDurationMs),
        totalDurationMs: round(metrics.model.totalDurationMs),
        tokensPerSecond: round(tokensPerSecond),
      },

      tools: metrics.tools,
    };
  }
}
