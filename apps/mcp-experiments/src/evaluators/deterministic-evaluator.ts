import { ExpectedTools } from '../types/scenarios.types.js';
import { ExperimentMetrics } from '../types/metrics.types.js';

export function evaluateScenario(
  expectedTools: ExpectedTools[],
  toolCalls: {
    name: string;
    arguments: Record<string, unknown>;
  }[],
  metrics: ExperimentMetrics,
) {
  const calledTools = new Set(toolCalls.map(({ name }) => name));

  const missingTools = expectedTools
    .filter(({ name, optional }) => !optional && !calledTools.has(name))
    .map(({ name }) => name);

  const unexpectedTools = toolCalls
    .filter(({ name }) => !expectedTools.some((tool) => tool.name === name))
    .map(({ name }) => name);

  const optionalToolsUsed = expectedTools
    .filter(({ name, optional }) => optional && calledTools.has(name))
    .map(({ name }) => name);

  return {
    toolSelection: {
      passed: missingTools.length === 0 && unexpectedTools.length === 0,
      ...(missingTools.length > 0 && { missingTools }),
      ...(unexpectedTools.length > 0 && { unexpectedTools }),
      ...(optionalToolsUsed.length > 0 && { optionalToolsUsed }),
    },
    toolExecution: {
      passed: metrics.tools.executions.every(({ success }) => success),
    },
  };
}
