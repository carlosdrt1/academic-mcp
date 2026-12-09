import { mkdir, writeFile } from 'fs/promises';

export async function createReport(
  reportName: string = 'report',
  results: any,
) {
  const now = new Date();
  await mkdir('results', { recursive: true });
  const filename = `results/${reportName}-${now.toISOString()}.json`;

  await writeFile(filename, JSON.stringify(results, null, 2));
}
