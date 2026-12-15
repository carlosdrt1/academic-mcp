export type ExperimentMetrics = {
  model: ModelMetrics;
  latency: LatencyMetrics;
  tokens: TokenMetrics;
  tools: ToolsMetrics;
};

export type TokenMetrics = {
  // Prompt inicial
  initialPromptTokens: number; // Tokens inicais do prompt

  // Consumo acumulado pelo modelo
  totalInputTokens: number; // - prompt_eval_count - Total acumulado de tokens (de todas as requests pro llm)
  totalOutputTokens: number; // - eval_count - Total acumulado de tokens (de todas as responses do llm)
  totalTokens: number; // totalInput + totalOutput
};

export type LatencyMetrics = {
  totalDurationMs: number; // Tempo total gasto no experimento (chat + tool executions)
  averageModelLatencyMs: number;
  averageToolLatencyMs: number; // Tempo médio gasto na execução de cada tool
  totalToolExecutionMs: number; // Tempo total gasto na execução de todas as tools
};

export type ModelMetrics = {
  modelRequests: number; // Numero de requests pro modelo
  totalGenerationMs: number; // - eval_duration -  Tempo acumulado gasto na geração de respostas pelo modelo
  totalPromptEvalDurationMs: number; // - prompt_eval_duration - Tempo acumulado gasto na avaliação do prompt pelo modelo
  totalLoadDurationMs: number; // - load_duration - Tempo acumulado gasto no carregamento do modelo
  totalDurationMs: number; // - total_duration - Tempo acumulado gasto do modelo na geração de resposta
  tokensPerSecond: number;
};

export type ToolsMetrics = {
  callsRequested: number; // Numero de chamadas requisitadas para as tools
  executions: ToolExecutionMetrics[]; // Lista de execuções das tools
};

export type ToolExecutionMetrics = {
  id: string;
  toolName: string;
  arguments: Record<string, unknown>;
  durationMs: number;
  success: boolean;
  error?: {
    reason: 'Unknown Tool' | 'Tool Execution Error';
    message?: string;
  };
};
