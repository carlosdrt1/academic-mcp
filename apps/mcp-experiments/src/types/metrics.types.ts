export type ToolExecutionMetric = {
  toolName: string;
  executionTimeMs: number;
  success: boolean;
  error?: {
    reason: 'Unknown Tool' | 'Tool Execution Error';
    message?: string;
  };
};

export type ExperimentMetrics = {
  latencyMs: number;

  totalInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;

  initialPromptTokens: number;

  totalInputProcessingMs: number;
  totalGenerationMs: number;
  totalModelDurationMs: number;
  totalModelLoadMs: number;

  callsRequested: number;
  toolExecutionMs: number;

  toolExecutions: ToolExecutionMetric[];
  modelRequests: number;
};
