import {
  Client,
  StreamableHTTPClientTransport,
  Tool,
} from '@modelcontextprotocol/client';
import { MCP_SERVER_URL } from '../config/variables.js';

export class McpClient {
  private readonly client: Client;
  private readonly transport: StreamableHTTPClientTransport;
  private connected: boolean = false;

  constructor() {
    this.client = new Client({ name: 'academic-mcp-client', version: '1.0.0' });
    this.transport = new StreamableHTTPClientTransport(new URL(MCP_SERVER_URL));
  }

  async connect() {
    if (this.connected) return;

    await this.client.connect(this.transport);
    this.connected = true;
  }

  async listTools(): Promise<Tool[]> {
    return (await this.client.listTools()).tools;
  }

  async callTool(name: string, args: Record<string, unknown> = {}) {
    return this.client.callTool({ name, arguments: args });
  }

  async close() {
    if (!this.connected) return;

    await this.client.close();
    this.connected = false;
  }
}
