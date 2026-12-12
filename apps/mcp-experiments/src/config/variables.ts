function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const MCP_SERVER_URL = required('MCP_SERVER_URL');
export const OLLAMA_MODEL = required('OLLAMA_MODEL');
export const OLLAMA_HOST = required('OLLAMA_HOST');
export const DESCRIPTION_TYPE = required('DESCRIPTION_TYPE');
