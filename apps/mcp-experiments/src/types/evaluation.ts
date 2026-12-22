import { Message } from 'ollama';
import { Scenario } from './scenarios.types.js';
import { ToolExecutionMetrics } from './metrics.types.js';

export type EvaluationInput = {
  scenario: Omit<Scenario, 'id' | 'complexity' | 'sectors'>;
  history: Message[];
  toolExecutions: Omit<ToolExecutionMetrics, 'durationMs'>[];
};

export type DimensionEvaluation = {
  score: number;
  reasoning: string;
  evidence: string[];
};

export type EvaluationResult = {
  toolSelection: DimensionEvaluation;
  argumentAccuracy: DimensionEvaluation;
  executionOrder: DimensionEvaluation;
  toolOutputUtilization: DimensionEvaluation;
  taskCompletion: DimensionEvaluation;

  overallAssessment: string;

  passed: boolean;
};
