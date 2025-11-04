---
description: Zyxel Switch MCP Server - A comprehensive Model Context Protocol server for Zyxel switch CLI commands
applyTo: '**'
---

# Zyxel Switch MCP Server

This project is a comprehensive MCP server that provides access to Zyxel switch CLI commands through a standardized protocol interface. The server enables AI applications to interact with Zyxel switches for network configuration, monitoring, and management operations.

## Project Overview

- **Language**: TypeScript/Node.js
- **Framework**: Model Context Protocol (MCP)
- **Target Hardware**: Zyxel Switches
- **Purpose**: CLI command execution and network management

## Key Features

- Complete Zyxel switch CLI command support
- Network configuration management
- Real-time monitoring capabilities
- Secure command execution
- Comprehensive error handling
- Extensive logging and debugging

## Development Guidelines

- Follow MCP protocol specifications strictly
- Implement proper error handling for all CLI operations
- Use TypeScript for type safety
- Include comprehensive documentation for all CLI commands
- Implement proper authentication and security measures
- Follow the MCP SDK patterns and best practices

## Architecture

The server follows the standard MCP architecture:
- **Tools**: CLI command execution functions
- **Resources**: Switch configuration and status data
- **Prompts**: Pre-configured templates for common operations

## References

- [MCP Specification](https://modelcontextprotocol.io/specification/latest)
- [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- Zyxel CLI Documentation (to be integrated from PDF)