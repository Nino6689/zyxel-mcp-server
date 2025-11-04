#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
  GetPromptRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { ZyxelCLIHandler } from "./cli/handler.js";
import { ZyxelToolsManager } from "./tools/manager.js";
import { ZyxelResourcesManager } from "./resources/manager.js";
import { ZyxelPromptsManager } from "./prompts/manager.js";

/**
 * Zyxel Switch MCP Server
 * 
 * A comprehensive Model Context Protocol server that provides access to Zyxel switch CLI commands
 * through a standardized protocol interface. Enables AI applications to interact with Zyxel switches
 * for network configuration, monitoring, and management operations.
 */
class ZyxelMCPServer {
  private server: Server;
  private cliHandler: ZyxelCLIHandler;
  private toolsManager: ZyxelToolsManager;
  private resourcesManager: ZyxelResourcesManager;
  private promptsManager: ZyxelPromptsManager;

  constructor() {
    this.server = new Server(
      {
        name: "zyxel-mcp-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
      }
    );

    // Initialize managers
    this.cliHandler = new ZyxelCLIHandler();
    this.toolsManager = new ZyxelToolsManager(this.cliHandler);
    this.resourcesManager = new ZyxelResourcesManager(this.cliHandler);
    this.promptsManager = new ZyxelPromptsManager();

    this.setupHandlers();
  }

  private setupHandlers(): void {
    // Tools handler
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return await this.toolsManager.listTools();
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      return await this.toolsManager.callTool(request.params);
    });

    // Resources handler
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => {
      return await this.resourcesManager.listResources();
    });

    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      return await this.resourcesManager.readResource(request.params);
    });

    // Prompts handler
    this.server.setRequestHandler(ListPromptsRequestSchema, async () => {
      return await this.promptsManager.listPrompts();
    });

    this.server.setRequestHandler(GetPromptRequestSchema, async (request) => {
      return await this.promptsManager.getPrompt(request.params);
    });
  }

  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Zyxel MCP Server running on stdio");
  }
}

// Start the server
async function main() {
  try {
    const server = new ZyxelMCPServer();
    await server.start();
  } catch (error) {
    console.error("Failed to start Zyxel MCP Server:", error);
    process.exit(1);
  }
}

// Check if this module is being run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { ZyxelMCPServer };