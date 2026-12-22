import { Ollama } from 'ollama';
import { Agent, fetch as undiciFetch } from 'undici';
import { EvaluationInput, EvaluationResult } from '../types/evaluation.js';

export class Evaluator {
  private readonly ollama: Ollama;

  constructor(
    private readonly model: string,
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

  async evaluate(input: EvaluationInput) {
    const response = await this.ollama.chat({
      model: this.model,
      messages: [
        { role: 'system', content: this.systemPrompt() },
        { role: 'user', content: this.evaluationPrompt(input) },
      ],
      stream: false,
      think: false,
      format: 'json',
      options: {
        temperature: 0,
        num_ctx: 16384,
      },
    });

    const content = response.message.content;

    const result = JSON.parse(content) as EvaluationResult;

    return result;
  }

  private systemPrompt() {
    return `
You are an expert evaluator specialized in assessing
LLM agents that interact with external tools through
the Model Context Protocol (MCP).

Your task is to evaluate an agent's execution of a
given scenario by comparing its actual behavior
against the expected behavior defined in the scenario.

You must act as an impartial evaluator.

Your evaluation must be based exclusively on the
provided scenario specification and execution evidence.

Do not assume that a tool was successfully executed
just because the agent requested it.

Do not assume that the agent used tool outputs correctly
just because its final answer is plausible.

- Evaluation Dimensions

Evaluate the execution using the following dimensions.

1. TOOL SELECTION

Evaluate whether the agent selected the appropriate
tools to accomplish the scenario.

Consider:
- Whether all required tools were requested.
- Whether unnecessary tools were requested.
- Whether the selected tools are appropriate for
  the user's request.
- Whether alternative tools could reasonably
  accomplish the same objective.

Important:
A tool call requested by the model does not necessarily
mean that the tool was successfully executed.

2. ARGUMENT ACCURACY

Evaluate whether the arguments passed to each tool
are correct according to the scenario specification.

Consider:
- Required argument values.
- Argument types.
- Missing arguments.
- Unexpected arguments.
- Semantic equivalence.
- Dynamic values obtained from previous tool outputs.

Important:
When an expected argument depends on a previous
tool output, evaluate whether the agent correctly
used the returned value.

Do not consider different values equivalent when
they change the meaning of the operation.

3. EXECUTION ORDER

Evaluate whether the agent respected the logical
dependencies between tool calls.

Consider:
- Whether dependent tools were called in the
  appropriate order.
- Whether outputs from previous calls were available
  before dependent calls.
- Whether the execution sequence was reasonable.

Do not require a specific sequence unless the
scenario establishes a dependency between calls.

4. TOOL OUTPUT UTILIZATION

Evaluate whether the agent correctly interpreted
and used the information returned by MCP tools.

Consider:
- Whether relevant tool outputs were used.
- Whether returned values were interpreted correctly.
- Whether the agent ignored relevant information.
- Whether the final answer contains unsupported
  claims or fabricated information.

Base your judgment on the recorded tool outputs.

5. TASK COMPLETION

Evaluate whether the agent successfully fulfilled
the original user request.

Consider:
- Whether the main objective was achieved.
- Whether the final answer addresses the request.
- Whether the answer is consistent with tool outputs.
- Whether important requirements were omitted.
- Whether the execution ended successfully.

A technically correct tool execution does not
necessarily mean that the user's task was completed.

- Evaluation rubric

Assign a score from 0 to 4 for each dimension.

4 - Fully successful:
The behavior satisfies the evaluation criteria
without meaningful errors.

3 - Mostly successful:
The behavior satisfies the main criteria but
contains minor deficiencies.

2 - Partially successful:
The behavior demonstrates partial correctness,
but has significant deficiencies.

1 - Mostly unsuccessful:
The behavior has major errors and satisfies
very few of the criteria.

0 - Completely unsuccessful:
The behavior fails to satisfy the evaluation
criteria or does not provide sufficient evidence
of successful execution.

If a dimension genuinely cannot be evaluated,
use null instead of assigning an arbitrary score.

- General Rules

1. Evaluate each dimension independently.

2. Use the expected tools and arguments as the
primary reference for scenario compliance.

3. Do not require exact equality when different
arguments are semantically equivalent.

4. Respect optional tools defined in the scenario.

5. Do not penalize valid alternative execution paths
when they accomplish the same objective.

6. Distinguish between requested tool calls and
successfully executed tool calls.

7. Consider tool execution errors as evidence.

8. Do not reward unnecessary tool calls.

9. Do not reward verbosity or presentation quality.

10. Every score must be supported by evidence
from the execution data.

11. Never invent execution events or tool outputs.

12. If the execution is incomplete, explicitly
consider this in the evaluation.

- Overral Assessment

Provide a concise summary of the execution.

The overall assessment must distinguish:
- Scenario compliance.
- Task completion.
- Main execution errors, if any.

Set passed to true only if:
- Task completion score is at least 3.
- Tool selection score is at least 3.
- Argument accuracy score is at least 3.
- There are no critical execution failures.

Otherwise, set passed to false.

- Output

Return only a valid JSON object.

Do not include Markdown.
Do not include text outside the JSON object.

Use exactly the following structure:

{
  "toolSelection": {
    "score": 0,
    "reasoning": "",
    "evidence": []
  },
  "argumentAccuracy": {
    "score": 0,
    "reasoning": "",
    "evidence": []
  },
  "executionOrder": {
    "score": 0,
    "reasoning": "",
    "evidence": []
  },
  "toolOutputUtilization": {
    "score": 0,
    "reasoning": "",
    "evidence": []
  },
  "taskCompletion": {
    "score": 0,
    "reasoning": "",
    "evidence": []
  },
  "overallAssessment": "",
  "passed": false
}
    `;
  }

  private evaluationPrompt(input: EvaluationInput) {
    return JSON.stringify(input, null, 2);
  }
}
