# Contributing to Zyxel Switch MCP Server

Thank you for your interest in contributing to the Zyxel Switch MCP Server! This document provides guidelines and instructions for contributing to the project.

## Development Environment Setup

### Prerequisites
- Node.js 18.0 or higher
- npm 8.0 or higher
- Git
- TypeScript knowledge
- Access to Zyxel switch hardware for testing (recommended)

### Initial Setup

1. **Fork the Repository**
   ```bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/zyxel-mcp-server.git
   cd zyxel-mcp-server
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Development Environment**
   ```bash
   # Install development tools globally (optional)
   npm install -g typescript ts-node nodemon
   
   # Build the project
   npm run build
   ```

4. **Run in Development Mode**
   ```bash
   npm run dev
   ```

## Project Structure

Understanding the codebase organization:

```
src/
├── index.ts              # Main MCP server entry point
├── cli/
│   ├── handler.ts        # CLI command execution and response handling
│   └── types.ts          # CLI type definitions and schemas
├── tools/
│   └── manager.ts        # MCP tools implementation (20+ tools)
├── resources/
│   └── manager.ts        # MCP resources implementation (12 resources)
└── prompts/
    └── manager.ts        # MCP prompts implementation (8 prompts)
```

### Key Components

- **CLI Handler**: Executes actual Zyxel CLI commands and parses responses
- **Tools Manager**: Implements MCP tools for interactive command execution
- **Resources Manager**: Provides read-only access to switch data
- **Prompts Manager**: Offers guided workflows for common operations

## Development Guidelines

### Code Style

1. **TypeScript Standards**
   - Use strict TypeScript settings
   - Prefer explicit typing over `any`
   - Use interfaces for object shapes
   - Follow naming conventions: PascalCase for types, camelCase for variables

2. **Code Organization**
   - Keep functions small and focused
   - Use descriptive variable and function names
   - Group related functionality together
   - Add JSDoc comments for public APIs

3. **Error Handling**
   - Always handle errors gracefully
   - Use typed error objects
   - Provide meaningful error messages
   - Log errors with appropriate context

### Example Code Style

```typescript
interface ZyxelCommandResult {
  success: boolean;
  output: string;
  error?: string;
}

/**
 * Executes a Zyxel CLI command and returns structured result
 * @param command - The CLI command to execute
 * @returns Promise with command result
 */
async function executeCommand(command: string): Promise<ZyxelCommandResult> {
  try {
    const output = await this.executeCliCommand(command);
    return {
      success: true,
      output: output.trim()
    };
  } catch (error) {
    return {
      success: false,
      output: '',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}
```

## Adding New Features

### Adding New CLI Commands

1. **Update CLI Handler** (`src/cli/handler.ts`)
   ```typescript
   // Add new command method
   async executeShowLldp(): Promise<string> {
     const command = 'show lldp neighbors';
     return this.executeCliCommand(command);
   }
   ```

2. **Add Type Definitions** (`src/cli/types.ts`)
   ```typescript
   // Add command schema
   export const ShowLldpSchema = z.object({
     interface: z.string().optional()
   });
   ```

3. **Update Tools Manager** (`src/tools/manager.ts`)
   ```typescript
   // Add new tool
   {
     name: 'zyxel_show_lldp',
     description: 'Display LLDP neighbor information',
     inputSchema: {
       type: 'object',
       properties: {
         interface: {
           type: 'string',
           description: 'Specific interface to check (optional)'
         }
       }
     }
   }
   ```

### Adding New Resources

1. **Update Resources Manager** (`src/resources/manager.ts`)
   ```typescript
   // Add new resource
   {
     uri: 'zyxel://switch/lldp',
     name: 'LLDP Neighbors',
     description: 'LLDP neighbor discovery information',
     mimeType: 'application/json'
   }
   ```

2. **Implement Resource Handler**
   ```typescript
   private async getLldpNeighbors(): Promise<any> {
     const output = await this.cliHandler.executeShowLldp();
     return this.parseLldpOutput(output);
   }
   ```

### Adding New Prompts

1. **Update Prompts Manager** (`src/prompts/manager.ts`)
   ```typescript
   {
     name: 'lldp_discovery',
     description: 'LLDP neighbor discovery and documentation',
     arguments: [
       {
         name: 'interface_range',
         description: 'Interface range to discover (optional)',
         required: false
       }
     ]
   }
   ```

## Testing

### Manual Testing

1. **Build and Start Server**
   ```bash
   npm run build
   npm start
   ```

2. **Test with MCP Client**
   - Configure your MCP client to connect to the server
   - Test various commands and scenarios
   - Verify responses match expected formats

3. **Hardware Testing**
   - Test against actual Zyxel switch hardware
   - Verify CLI command syntax and responses
   - Test error handling with invalid commands

### Unit Testing (Future)

We welcome contributions to add comprehensive unit testing:

1. **Framework**: Jest or similar
2. **Mock CLI responses** for testing without hardware
3. **Test all command parsers** and response formatters
4. **Validate MCP protocol compliance**

## Documentation

### Code Documentation

- Add JSDoc comments for all public methods
- Document complex algorithms and business logic
- Include usage examples in comments
- Keep README.md updated with new features

### CLI Documentation

When adding new commands:

1. **Update Command List**: Add to README.md and EXAMPLES.md
2. **Add Usage Examples**: Show real-world scenarios
3. **Document Parameters**: Explain all command options
4. **Note Model Compatibility**: Specify which Zyxel models support the command

## Submitting Changes

### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/add-lldp-support
   ```

2. **Make Your Changes**
   - Follow coding standards
   - Add tests if applicable
   - Update documentation

3. **Test Thoroughly**
   ```bash
   npm run build
   npm run lint  # If available
   # Test manually with switch hardware
   ```

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add LLDP neighbor discovery support
   
   - Add show lldp command to CLI handler
   - Implement LLDP resource for neighbor data
   - Add LLDP discovery prompt workflow
   - Update documentation with examples"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/add-lldp-support
   # Create pull request on GitHub
   ```

### Commit Message Format

Use conventional commits format:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

### Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] Changes are tested on actual hardware (if possible)
- [ ] Documentation is updated
- [ ] Commit messages follow conventional format
- [ ] PR description explains the changes clearly
- [ ] Breaking changes are documented

## CLI Command Integration

### Extracting Commands from Documentation

When adding support for new Zyxel models or firmware versions:

1. **Gather Documentation**
   - Obtain official CLI reference guides
   - Note firmware version compatibility
   - Identify model-specific commands

2. **Extract Command Syntax**
   - Document exact command format
   - Note parameter requirements
   - Capture response formats

3. **Test with Hardware**
   - Verify commands work on actual switches
   - Document any variations between models
   - Note firmware-specific behavior

### Response Parsing

Create robust parsers for CLI output:

```typescript
private parseInterfaceStatus(output: string): InterfaceStatus[] {
  const interfaces: InterfaceStatus[] = [];
  const lines = output.split('\n');
  
  // Skip header lines and parse data
  for (const line of lines.slice(2)) {
    if (line.trim()) {
      const parts = line.trim().split(/\s+/);
      interfaces.push({
        port: parts[0],
        name: parts[1] || '',
        status: parts[2],
        vlan: parseInt(parts[3]),
        duplex: parts[4],
        speed: parts[5]
      });
    }
  }
  
  return interfaces;
}
```

## Getting Help

### Community Support

- **GitHub Issues**: For bug reports and feature requests
- **Discussions**: For questions and community support
- **Documentation**: Check existing docs first

### Development Questions

If you need help with:

- **MCP Protocol**: Check the [MCP Specification](https://modelcontextprotocol.io/specification/latest)
- **TypeScript**: Review TypeScript documentation
- **Zyxel CLI**: Consult official Zyxel documentation
- **Project Structure**: Ask in GitHub Discussions

## Recognition

Contributors will be:

- Listed in the project README
- Credited in release notes
- Invited to join the maintainer team (for significant contributions)

## License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to the Zyxel Switch MCP Server! Your contributions help make network management more accessible and automated.