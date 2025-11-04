# Installation and Setup Guide

## Prerequisites

Before installing the Zyxel Switch MCP Server, ensure you have the following:

### System Requirements
- **Node.js**: Version 18.0 or higher ([Download Node.js](https://nodejs.org/))
- **npm**: Version 8.0 or higher (comes with Node.js)
- **Git**: For cloning the repository ([Download Git](https://git-scm.com/))
- **Network Access**: To your Zyxel switches via SSH

### Supported Zyxel Models
- GS1920 Series (24/48 port variants)
- GS1900 Series
- XGS1930 Series
- XGS2220 Series
- Other managed Zyxel switches with CLI access

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/zyxel-mcp-server.git
cd zyxel-mcp-server
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Build the Project
```bash
npm run build
```

### 4. Start the Server
```bash
npm start
```

The MCP server will start and be ready to accept connections!

## MCP Client Configuration

### For Claude Desktop
Add this to your Claude Desktop configuration (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):

```json
{
  "mcpServers": {
    "zyxel-switch": {
      "command": "node",
      "args": ["/path/to/zyxel-mcp-server/build/index.js"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### For Other MCP Clients
Configure your MCP client to connect to the server using:
- **Transport**: stdio
- **Command**: `node /path/to/zyxel-mcp-server/build/index.js`

## Development Setup

### 1. Clone and Install
```bash
git clone https://github.com/YOUR_USERNAME/zyxel-mcp-server.git
cd zyxel-mcp-server
npm install
```

### 2. Development Mode
```bash
npm run dev
```
This runs the TypeScript compiler in watch mode, automatically rebuilding when files change.

### 3. Available Scripts
```bash
npm run build      # Build the project for production
npm run dev        # Watch mode for development
npm run clean      # Clean build artifacts
npm run lint       # Run linting (if configured)
npm test           # Run tests (if configured)
```

## Switch Configuration

### Enable SSH on Your Zyxel Switch
1. Connect to your switch via console or web interface
2. Enable SSH access:
   ```
   configure terminal
   ip ssh server
   ip ssh server enable
   username admin privilege 15 password your_password
   exit
   write memory
   ```

### Verify Connectivity
Test SSH access to your switch:
```bash
ssh admin@192.168.1.1
```

## Usage Examples

### Basic Connection Test
Once the MCP server is running and connected to your MCP client:

1. **Connect to Switch**:
   ```
   Connect to my Zyxel switch at 192.168.1.1 with username admin
   ```

2. **Check System Information**:
   ```
   Show me the system version and information
   ```

3. **View Interface Status**:
   ```
   Display all interface status and configuration
   ```

4. **Manage VLANs**:
   ```
   Create VLAN 100 named "Servers" and show VLAN configuration
   ```

### Advanced Configuration
The server supports all major Zyxel CLI commands through natural language:

- **System Management**: Version info, configuration, system status
- **Interface Control**: Port configuration, switchport modes, speed/duplex
- **VLAN Management**: Create, modify, delete VLANs
- **Network Monitoring**: MAC tables, ARP tables, interface statistics
- **Security**: Authentication, access control, logging

## Troubleshooting

### Common Issues

#### 1. "Cannot connect to switch"
- Verify SSH is enabled on the switch
- Check network connectivity: `ping 192.168.1.1`
- Confirm credentials are correct
- Ensure switch IP address is reachable

#### 2. "Permission denied"
- Verify username/password are correct
- Check user has proper privilege level (15 recommended)
- Ensure SSH access is enabled for the user

#### 3. "MCP server not starting"
- Check Node.js version: `node --version` (should be 18+)
- Verify all dependencies installed: `npm install`
- Check for build errors: `npm run build`

#### 4. "Command not recognized"
- Verify your switch model is supported
- Check firmware version compatibility
- Some commands may vary between switch models

### Debug Mode
Enable verbose logging:
```bash
DEBUG=* npm start
```

### Getting Help
1. Check the [CLI Integration Status](CLI_INTEGRATION_STATUS.md)
2. Review [Contributing Guidelines](CONTRIBUTING.md)
3. Open an issue on GitHub for support

## Security Considerations

### Credentials Management
- Never commit switch credentials to version control
- Use environment variables for sensitive information
- Consider using SSH keys instead of passwords
- Implement proper access controls on the MCP server

### Network Security
- Use secure networks for switch management
- Consider VPN access for remote management
- Implement proper firewall rules
- Monitor access logs regularly

## Production Deployment

### 1. Environment Setup
```bash
# Set production environment
export NODE_ENV=production

# Optional: Set custom port
export PORT=3000
```

### 2. Process Management
Consider using a process manager like PM2:
```bash
npm install -g pm2
pm2 start build/index.js --name zyxel-mcp-server
```

### 3. Monitoring
- Monitor server logs
- Set up health checks
- Monitor switch connectivity
- Track resource usage

## Next Steps

1. **Test Connection**: Verify you can connect to your Zyxel switch
2. **Explore Commands**: Try different CLI commands through the MCP interface
3. **Read Documentation**: Review the complete feature list in README.md
4. **Contribute**: Help improve the project (see CONTRIBUTING.md)

---

**Need Help?** Open an issue on GitHub or check our documentation for more detailed information!