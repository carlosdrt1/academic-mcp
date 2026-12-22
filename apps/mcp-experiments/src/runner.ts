import { Tool } from '@modelcontextprotocol/client';
import { OllamaClient } from './clients/ollama.client.js';
import { Scenario } from './types/scenarios.types.js';
import { evaluateScenario } from './evaluators/deterministic-evaluator.js';
import { Evaluator } from './evaluators/llm-evaluator.js';

export async function executeScenario(
  tools: Tool[],
  scenario: Scenario,
  ollama: OllamaClient,
  evaluator: Evaluator,
) {
  console.log(`[RUNNER] Running scenario: ${scenario.id}`);
  console.log(`[RUNNER] Scenario prompt: ${scenario.prompt}`);

  console.log(
    '[RUNNER] Expected tools:',
    scenario.expectedTools.map((tool) => tool.name),
  );

  const { completed, executionError, toolCalls, metrics, history } =
    await ollama.chat(scenario.prompt, tools);

  const evaluation = evaluateScenario(
    scenario.expectedTools,
    toolCalls,
    metrics,
  );

  console.log(
    '\n[RESULT] Tools called:',
    toolCalls.map(({ name }) => name),
  );
  console.log('[RESULT] Deterministic evaluation:', evaluation);

  const toolsToEvaluate = metrics.tools.executions.map(
    ({ durationMs, ...rest }) => rest,
  );

  console.log('\n[INFO] running llm evaluation');
  const llmEvaluation = await evaluator.evaluate({
    scenario: {
      name: scenario.name,
      prompt: scenario.prompt,
      expectedTools: scenario.expectedTools,
    },
    toolExecutions: toolsToEvaluate,
    history,
  });

  return {
    scenario: {
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      complexity: scenario.complexity,
      sectors: scenario.sectors,
      expectedTools: scenario.expectedTools,
    },

    execution: {
      completed,
      toolCalls,
      error: executionError,
    },

    evaluation: {
      deterministicEvaluation: evaluation,
      llmEvaluation,
    },

    metrics,
    chatHistory: history,
  };
}
