import { Tool } from '@modelcontextprotocol/client';
import { OllamaClient } from './clients/ollama.client.js';
import { Scenario } from './types/scenarios.types.js';

export async function executeScenario(
  tools: Tool[],
  scenario: Scenario,
  ollama: OllamaClient,
) {
  console.log(`[RUNNER] Running scenario: ${scenario.id}`);
  console.log(`[RUNNER] Scenario prompt: ${scenario.prompt}`);

  console.log(
    '[RUNNER] Expected tools:',
    scenario.expectedTools.map((tool) => tool.name),
  );

  const { toolCalls, metrics, history, executionError } = await ollama.chat(
    scenario.prompt,
    tools,
  );

  const requiredTools = scenario.expectedTools.filter((tool) => !tool.optional);
  const optionalTools = scenario.expectedTools.filter((tool) => tool.optional);

  console.log(
    '\n[RESULT] Tools called:',
    toolCalls.map((tool) => tool.name),
  );

  const calledToolNames = new Set(toolCalls.map((tool) => tool.name));

  const missingTools = requiredTools.filter(
    (expected) => !calledToolNames.has(expected.name),
  );

  const usedOptionalTools = optionalTools.filter((expected) =>
    calledToolNames.has(expected.name),
  );

  const expectedToolNames = new Set(
    scenario.expectedTools.map((tool) => tool.name),
  );

  const unexpectedTools = toolCalls.filter(
    (actual) => !expectedToolNames.has(actual.name),
  );

  const toolSelectionPassed =
    missingTools.length === 0 && unexpectedTools.length === 0;
  const toolExecutionPassed = metrics.tools.callsFailed === 0;
  const passed = toolSelectionPassed && toolExecutionPassed;

  console.log('[RESULT] tools evaluation:', {
    toolSelection: toolSelectionPassed,
    missingTools,
    passed,
  });

  return {
    scenario: {
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      sectors: scenario.sectors,
    },
    tools: {
      expectedTools: scenario.expectedTools,
      toolsCalled: toolCalls,
    },
    evaluation: {
      passed,
      toolSelection: {
        toolSelectionPassed,
        missingTools: missingTools.map((tool) => tool.name),
        usedOptionalTools: usedOptionalTools.map((tool) => tool.name),
        unexpectedTools: unexpectedTools.map((tool) => tool.name),
      },
      execution: {
        passed: toolExecutionPassed,
        error: executionError,
      },
    },
    metrics,
    chatHistory: history,
  };
}
