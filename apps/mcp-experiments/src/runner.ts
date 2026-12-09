import { Tool } from '@modelcontextprotocol/client';
import { OllamaClient } from './clients/ollama.client.js';
import { Scenario } from './types/scenarios.types.js';

export async function executeScenario(
  tools: Tool[],
  scenario: Scenario,
  ollama: OllamaClient,
) {
  console.log(`Running scenario: ${scenario.id}`);
  console.log(`Prompt: ${scenario.prompt}`);

  console.log(
    'Expected tools:',
    scenario.expectedTools.map((tool) => tool.name),
  );

  const { response, toolCalls, metrics } = await ollama.chat(
    scenario.prompt,
    tools,
  );

  const requiredTools = scenario.expectedTools.filter((tool) => !tool.optional);
  const optionalTools = scenario.expectedTools.filter((tool) => tool.optional);
  const calledToolNames = toolCalls.map((tool) => tool.name);

  console.log(
    'Tools called:',
    toolCalls.map((tool) => tool.name),
  );

  const missingTools = requiredTools.filter(
    (expected) => !toolCalls.some((actual) => actual.name === expected.name),
  );

  const usedOptionalTools = optionalTools.filter((expected) =>
    calledToolNames.includes(expected.name),
  );
  const toolSelectionPassed = missingTools.length === 0;

  console.log('Evaluation:', {
    toolSelection: toolSelectionPassed,
    missingTools,
    passed: toolSelectionPassed,
  });
  console.log('Metrics:', metrics);
  console.log('Final response:', response?.message.content);

  return {
    scenarioId: scenario.id,
    tools: {
      toolsCalled: toolCalls,
      expectedTools: scenario.expectedTools,
    },
    evaluation: {
      toolSelection: {
        passed: toolSelectionPassed,
        missingTools: missingTools.map((tool) => tool.name),
        usedOptionalTools: usedOptionalTools.map((tool) => tool.name),
      },
      passed: toolSelectionPassed,
    },
    metrics,
    finalResponse: response?.message.content,
  };
}
