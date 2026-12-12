import { mkdir, writeFile } from 'fs/promises';
import { DESCRIPTION_TYPE, OLLAMA_MODEL } from '../config/variables.js';

export async function createReport(
  reportName: string = 'report',
  results: any,
) {
  console.log('\n[REPORT] Writing report');
  const now = new Date();
  await mkdir('results', { recursive: true });
  const filename = `results/${reportName}-${now.toISOString()}.json`;

  await writeFile(
    filename,
    JSON.stringify(
      {
        reportName,
        descriptionType: DESCRIPTION_TYPE,
        model: OLLAMA_MODEL,
        results,
      },
      null,
      2,
    ),
  );

  console.log(`[REPORT] Report saved in ${filename}`);
}
