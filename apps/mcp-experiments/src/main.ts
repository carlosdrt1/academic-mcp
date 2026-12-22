import 'dotenv/config';
import { McpClient } from './clients/mcp.client.js';
import { OllamaClient } from './clients/ollama.client.js';
import {
  DESCRIPTION_TYPE,
  OLLAMA_HOST,
  OLLAMA_MODEL,
} from './config/variables.js';
import { scenarios } from './scenarios/scenarios.js';
import { executeScenario } from './runner.js';
import { createReport } from './utils/create-report.js';
import { Evaluator } from './evaluators/llm-evaluator.js';

async function main() {
  const mcp = new McpClient();
  const ollama = new OllamaClient(OLLAMA_MODEL, mcp, OLLAMA_HOST);
  const llmEvaluator = new Evaluator(OLLAMA_MODEL, OLLAMA_HOST);

  try {
    console.log(`[INFO] Model: ${OLLAMA_MODEL}`);

    await mcp.connect();
    console.log('[INFO] MCP connected successfully.');

    const tools = await mcp.listTools();
    console.log(`${tools.length} tools loaded.`);

    const results = [];

    console.log('\n[INFO] Single sector scenarios execution');
    for (const [i, scenario] of scenarios.entries()) {
      console.log(`\n[INFO] Scenario ${i + 1}/${scenarios.length}`);

      const result = await executeScenario(
        tools,
        scenario,
        ollama,
        llmEvaluator,
      );

      results.push(result);
      console.log(`[INFO] Scenario ${scenario.id} completed`);
    }

    await createReport(`single-${OLLAMA_MODEL}-${DESCRIPTION_TYPE}`, results);
  } catch (error) {
    console.error(error);
  } finally {
    await mcp.close();
  }
}

main();
