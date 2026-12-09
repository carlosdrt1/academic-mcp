import 'dotenv/config';
import { McpClient } from './clients/mcp.client.js';
import { OllamaClient } from './clients/ollama.client.js';
import { OLLAMA_HOST, OLLAMA_MODEL } from './config/variables.js';
import { singleSectorScenarios } from './scenarios/single.scenario.js';
import { executeScenario } from './runner.js';
import { createReport } from './utils/create-report.js';

async function main() {
  const mcp = new McpClient();
  const ollama = new OllamaClient(OLLAMA_MODEL, mcp, OLLAMA_HOST);

  try {
    console.log(`Model: ${OLLAMA_MODEL}`);

    await mcp.connect();
    console.log('MCP connected successfully.');

    const tools = await mcp.listTools();
    console.log(`${tools.length} tools loaded.`);

    const results = [];

    console.log('Single sector scenarios');
    for (const [i, scenario] of singleSectorScenarios.entries()) {
      console.log(`\nScenario ${i + 1}/${singleSectorScenarios.length}`);

      const result = await executeScenario(tools, scenario, ollama);

      results.push(result);
      console.log(`Result: ${result.evaluation.passed ? 'PASSED' : 'FAILED'}`);
    }

    await createReport(`single-${OLLAMA_MODEL}-concise`, results);
  } catch (error) {
    console.error(error);
  } finally {
    await mcp.close();
  }
}

main();
