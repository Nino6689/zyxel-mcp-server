import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { ZyxelCLIHandler } from "../cli/handler.js";
import { 
  ZyxelCommand, 
  ZyxelCommandCategory,
  ZyxelConnectionConfig,
  ZyxelConnectionConfigSchema 
} from "../cli/types.js";
import { z } from "zod";

/**
 * Zyxel Tools Manager
 * 
 * Manages all MCP tools for Zyxel switch operations.
 * Each tool corresponds to a specific CLI operation or command group.
 */
export class ZyxelToolsManager {
  constructor(private cliHandler: ZyxelCLIHandler) {}

  /**
   * List all available tools for Zyxel switch management
   */
  async listTools(): Promise<{ tools: Tool[] }> {
    const tools: Tool[] = [
      // Connection Management Tools
      {
        name: "zyxel_connect",
        description: "Connect to a Zyxel switch using Telnet or SSH",
        inputSchema: {
          type: "object",
          properties: {
            host: {
              type: "string",
              description: "IP address or hostname of the Zyxel switch",
            },
            port: {
              type: "number",
              description: "Port number (default: 23 for Telnet, 22 for SSH)",
              default: 23,
            },
            username: {
              type: "string", 
              description: "Username for authentication",
            },
            password: {
              type: "string",
              description: "Password for authentication",
            },
            enablePassword: {
              type: "string",
              description: "Enable password for privileged mode (optional)",
            },
            protocol: {
              type: "string",
              enum: ["telnet", "ssh"],
              description: "Connection protocol",
              default: "telnet",
            },
            timeout: {
              type: "number",
              description: "Connection timeout in milliseconds",
              default: 30000,
            },
          },
          required: ["host", "username", "password"],
        },
      },

      {
        name: "zyxel_disconnect",
        description: "Disconnect from the Zyxel switch",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },

      {
        name: "zyxel_connection_status",
        description: "Get the current connection status",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },

      // System Information Tools
      {
        name: "zyxel_show_version",
        description: "Display system version information",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },

      {
        name: "zyxel_show_system_info",
        description: "Display comprehensive system information",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },

      // Configuration Tools
      {
        name: "zyxel_show_running_config",
        description: "Display the current running configuration",
        inputSchema: {
          type: "object",
          properties: {
            section: {
              type: "string",
              description: "Specific configuration section to show (optional)",
            },
          },
        },
      },

      {
        name: "zyxel_show_startup_config", 
        description: "Display the startup configuration",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },

      {
        name: "zyxel_save_config",
        description: "Save running configuration to startup configuration",
        inputSchema: {
          type: "object",
          properties: {
            confirm: {
              type: "boolean",
              description: "Confirm the save operation",
              default: true,
            },
          },
        },
      },

      // Interface Management Tools
      {
        name: "zyxel_show_interfaces",
        description: "Display interface status and configuration",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Specific interface to show (e.g., 'ethernet 1/1')",
            },
            detail: {
              type: "boolean",
              description: "Show detailed interface information",
              default: false,
            },
          },
        },
      },

      {
        name: "zyxel_configure_interface",
        description: "Configure interface settings",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Interface to configure (e.g., 'ethernet 1/1')",
            },
            description: {
              type: "string",
              description: "Interface description",
            },
            shutdown: {
              type: "boolean",
              description: "Shutdown or enable the interface",
            },
            speed: {
              type: "string",
              enum: ["auto", "10", "100", "1000"],
              description: "Interface speed",
            },
            duplex: {
              type: "string",
              enum: ["auto", "half", "full"],
              description: "Interface duplex mode",
            },
          },
          required: ["interface"],
        },
      },

      // VLAN Management Tools
      {
        name: "zyxel_show_vlan",
        description: "Display VLAN information",
        inputSchema: {
          type: "object",
          properties: {
            vlanId: {
              type: "number",
              description: "Specific VLAN ID to show",
              minimum: 1,
              maximum: 4094,
            },
          },
        },
      },

      {
        name: "zyxel_create_vlan",
        description: "Create a new VLAN",
        inputSchema: {
          type: "object",
          properties: {
            vlanId: {
              type: "number",
              description: "VLAN ID to create",
              minimum: 1,
              maximum: 4094,
            },
            name: {
              type: "string",
              description: "VLAN name",
            },
          },
          required: ["vlanId"],
        },
      },

      {
        name: "zyxel_configure_switchport",
        description: "Configure switchport settings for an interface",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Interface to configure (e.g., 'ethernet 1/1')",
            },
            mode: {
              type: "string",
              enum: ["access", "trunk"],
              description: "Switchport mode",
            },
            accessVlan: {
              type: "number",
              description: "Access VLAN ID (for access mode)",
              minimum: 1,
              maximum: 4094,
            },
            allowedVlans: {
              type: "string",
              description: "Allowed VLANs for trunk mode (e.g., '1,10,20-30')",
            },
          },
          required: ["interface", "mode"],
        },
      },

      // MAC Address Table Tools
      {
        name: "zyxel_show_mac_table",
        description: "Display MAC address table",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Show MAC addresses for specific interface",
            },
            vlan: {
              type: "number",
              description: "Show MAC addresses for specific VLAN",
            },
            address: {
              type: "string",
              description: "Show specific MAC address",
            },
          },
        },
      },

      {
        name: "zyxel_clear_mac_table",
        description: "Clear MAC address table entries",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Clear MAC addresses for specific interface",
            },
            vlan: {
              type: "number",
              description: "Clear MAC addresses for specific VLAN",
            },
          },
        },
      },

      // Spanning Tree Tools
      {
        name: "zyxel_show_spanning_tree",
        description: "Display Spanning Tree Protocol information",
        inputSchema: {
          type: "object",
          properties: {
            instance: {
              type: "number",
              description: "STP instance number",
            },
            interface: {
              type: "string",
              description: "Show STP info for specific interface",
            },
          },
        },
      },

      // Monitoring Tools
      {
        name: "zyxel_show_arp_table",
        description: "Display ARP table",
        inputSchema: {
          type: "object",
          properties: {
            interface: {
              type: "string",
              description: "Show ARP entries for specific interface",
            },
            ipAddress: {
              type: "string",
              description: "Show ARP entry for specific IP address",
            },
          },
        },
      },

      {
        name: "zyxel_ping",
        description: "Ping a remote host from the switch",
        inputSchema: {
          type: "object",
          properties: {
            target: {
              type: "string",
              description: "Target IP address or hostname to ping",
            },
            count: {
              type: "number",
              description: "Number of ping packets to send",
              default: 4,
              minimum: 1,
              maximum: 100,
            },
            size: {
              type: "number",
              description: "Ping packet size in bytes", 
              default: 56,
              minimum: 32,
              maximum: 1472,
            },
          },
          required: ["target"],
        },
      },

      // Custom CLI Command Tool
      {
        name: "zyxel_execute_cli",
        description: "Execute a raw CLI command on the Zyxel switch",
        inputSchema: {
          type: "object",
          properties: {
            command: {
              type: "string",
              description: "CLI command to execute",
            },
            privilegeLevel: {
              type: "string",
              enum: ["user", "privilege", "config"],
              description: "Required privilege level for the command",
              default: "user",
            },
          },
          required: ["command"],
        },
      },
    ];

    return { tools };
  }

  /**
   * Call a specific tool with the provided parameters
   */
  async callTool(params: { name: string; arguments?: any }): Promise<any> {
    const { name, arguments: args = {} } = params;

    try {
      switch (name) {
        case "zyxel_connect":
          return await this.handleConnect(args);
        
        case "zyxel_disconnect":
          return await this.handleDisconnect();
        
        case "zyxel_connection_status":
          return await this.handleConnectionStatus();
        
        case "zyxel_show_version":
          return await this.handleShowVersion();
        
        case "zyxel_show_system_info":
          return await this.handleShowSystemInfo();
        
        case "zyxel_show_running_config":
          return await this.handleShowRunningConfig(args);
        
        case "zyxel_show_startup_config":
          return await this.handleShowStartupConfig();
        
        case "zyxel_save_config":
          return await this.handleSaveConfig(args);
        
        case "zyxel_show_interfaces":
          return await this.handleShowInterfaces(args);
        
        case "zyxel_configure_interface":
          return await this.handleConfigureInterface(args);
        
        case "zyxel_show_vlan":
          return await this.handleShowVlan(args);
        
        case "zyxel_create_vlan":
          return await this.handleCreateVlan(args);
        
        case "zyxel_configure_switchport":
          return await this.handleConfigureSwitchport(args);
        
        case "zyxel_show_mac_table":
          return await this.handleShowMacTable(args);
        
        case "zyxel_clear_mac_table":
          return await this.handleClearMacTable(args);
        
        case "zyxel_show_spanning_tree":
          return await this.handleShowSpanningTree(args);
        
        case "zyxel_show_arp_table":
          return await this.handleShowArpTable(args);
        
        case "zyxel_ping":
          return await this.handlePing(args);
        
        case "zyxel_execute_cli":
          return await this.handleExecuteCli(args);
        
        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error executing tool '${name}': ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }

  // Tool implementation methods
  private async handleConnect(args: any) {
    try {
      const config = ZyxelConnectionConfigSchema.parse(args);
      this.cliHandler.setConnectionConfig(config);
      await this.cliHandler.connect();
      
      return {
        content: [
          {
            type: "text",
            text: `Successfully connected to Zyxel switch at ${config.host}:${config.port} using ${config.protocol.toUpperCase()}`,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Connection failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async handleDisconnect() {
    await this.cliHandler.disconnect();
    return {
      content: [
        {
          type: "text",
          text: "Disconnected from Zyxel switch",
        },
      ],
    };
  }

  private async handleConnectionStatus() {
    const status = this.cliHandler.getConnectionStatus();
    return {
      content: [
        {
          type: "text",
          text: `Connection Status:
- Connected: ${status.connected}
- Mode: ${status.mode}
- Host: ${status.config?.host || 'N/A'}
- Protocol: ${status.config?.protocol || 'N/A'}`,
        },
      ],
    };
  }

  private async handleShowVersion() {
    const result = await this.cliHandler.executeRawCommand("show version");
    return {
      content: [
        {
          type: "text",
          text: `Command: ${result.command}
Execution Time: ${result.executionTime}ms
Output:
${result.output}`,
        },
      ],
    };
  }

  private async handleShowSystemInfo() {
    const commands = [
      "show version",
      "show system",
      "show memory",
      "show cpu",
    ];
    
    const results = await Promise.all(
      commands.map(cmd => this.cliHandler.executeRawCommand(cmd))
    );
    
    return {
      content: [
        {
          type: "text",
          text: results
            .map(result => `Command: ${result.command}\nOutput:\n${result.output}\n`)
            .join("\n---\n"),
        },
      ],
    };
  }

  private async handleShowRunningConfig(args: any) {
    let command = "show running-config";
    if (args.section) {
      command += ` ${args.section}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `Current Running Configuration:
${result.output}`,
        },
      ],
    };
  }

  private async handleShowStartupConfig() {
    const result = await this.cliHandler.executeRawCommand("show startup-config");
    return {
      content: [
        {
          type: "text", 
          text: `Startup Configuration:
${result.output}`,
        },
      ],
    };
  }

  private async handleSaveConfig(args: any) {
    if (!args.confirm) {
      return {
        content: [
          {
            type: "text",
            text: "Configuration save cancelled - confirmation required",
          },
        ],
      };
    }
    
    const result = await this.cliHandler.executeRawCommand("copy running-config startup-config");
    return {
      content: [
        {
          type: "text",
          text: `Configuration saved successfully.\nExecution time: ${result.executionTime}ms`,
        },
      ],
    };
  }

  private async handleShowInterfaces(args: any) {
    let command = "show interfaces";
    if (args.interface) {
      command += ` ${args.interface}`;
    }
    if (args.detail) {
      command += " detail";
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `Interface Information:
${result.output}`,
        },
      ],
    };
  }

  private async handleConfigureInterface(args: any) {
    const commands: string[] = [
      `interface ${args.interface}`,
    ];
    
    if (args.description) {
      commands.push(`description "${args.description}"`);
    }
    
    if (args.shutdown !== undefined) {
      commands.push(args.shutdown ? "shutdown" : "no shutdown");
    }
    
    if (args.speed && args.speed !== "auto") {
      commands.push(`speed ${args.speed}`);
    }
    
    if (args.duplex && args.duplex !== "auto") {
      commands.push(`duplex ${args.duplex}`);
    }
    
    commands.push("exit");
    
    const results = await Promise.all(
      commands.map(cmd => this.cliHandler.executeRawCommand(cmd))
    );
    
    return {
      content: [
        {
          type: "text",
          text: `Interface ${args.interface} configured successfully.\nCommands executed:\n${commands.join('\n')}`,
        },
      ],
    };
  }

  private async handleShowVlan(args: any) {
    let command = "show vlan";
    if (args.vlanId) {
      command += ` ${args.vlanId}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `VLAN Information:
${result.output}`,
        },
      ],
    };
  }

  private async handleCreateVlan(args: any) {
    const commands: string[] = [
      `vlan ${args.vlanId}`,
    ];
    
    if (args.name) {
      commands.push(`name "${args.name}"`);
    }
    
    commands.push("exit");
    
    const results = await Promise.all(
      commands.map(cmd => this.cliHandler.executeRawCommand(cmd))
    );
    
    return {
      content: [
        {
          type: "text",
          text: `VLAN ${args.vlanId} created successfully${args.name ? ` with name "${args.name}"` : ''}.`,
        },
      ],
    };
  }

  private async handleConfigureSwitchport(args: any) {
    const commands: string[] = [
      `interface ${args.interface}`,
      `switchport mode ${args.mode}`,
    ];
    
    if (args.mode === "access" && args.accessVlan) {
      commands.push(`switchport access vlan ${args.accessVlan}`);
    }
    
    if (args.mode === "trunk" && args.allowedVlans) {
      commands.push(`switchport trunk allowed vlan ${args.allowedVlans}`);
    }
    
    commands.push("exit");
    
    const results = await Promise.all(
      commands.map(cmd => this.cliHandler.executeRawCommand(cmd))
    );
    
    return {
      content: [
        {
          type: "text",
          text: `Switchport configured successfully for interface ${args.interface} in ${args.mode} mode.`,
        },
      ],
    };
  }

  private async handleShowMacTable(args: any) {
    let command = "show mac address-table";
    
    if (args.interface) {
      command += ` interface ${args.interface}`;
    }
    if (args.vlan) {
      command += ` vlan ${args.vlan}`;
    }
    if (args.address) {
      command += ` address ${args.address}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `MAC Address Table:
${result.output}`,
        },
      ],
    };
  }

  private async handleClearMacTable(args: any) {
    let command = "clear mac address-table dynamic";
    
    if (args.interface) {
      command += ` interface ${args.interface}`;
    }
    if (args.vlan) {
      command += ` vlan ${args.vlan}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `MAC address table cleared successfully.`,
        },
      ],
    };
  }

  private async handleShowSpanningTree(args: any) {
    let command = "show spanning-tree";
    
    if (args.instance) {
      command += ` instance ${args.instance}`;
    }
    if (args.interface) {
      command += ` interface ${args.interface}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `Spanning Tree Information:
${result.output}`,
        },
      ],
    };
  }

  private async handleShowArpTable(args: any) {
    let command = "show arp";
    
    if (args.interface) {
      command += ` interface ${args.interface}`;
    }
    if (args.ipAddress) {
      command += ` ${args.ipAddress}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `ARP Table:
${result.output}`,
        },
      ],
    };
  }

  private async handlePing(args: any) {
    let command = `ping ${args.target}`;
    
    if (args.count && args.count !== 4) {
      command += ` count ${args.count}`;
    }
    if (args.size && args.size !== 56) {
      command += ` size ${args.size}`;
    }
    
    const result = await this.cliHandler.executeRawCommand(command);
    return {
      content: [
        {
          type: "text",
          text: `Ping Results:
${result.output}`,
        },
      ],
    };
  }

  private async handleExecuteCli(args: any) {
    const command: ZyxelCommand = {
      category: ZyxelCommandCategory.SYSTEM, // Default category
      command: args.command,
      description: "Custom CLI command",
      privilegeLevel: args.privilegeLevel || "user",
      requiresConfirmation: false,
    };
    
    const result = await this.cliHandler.executeCommand(command);
    
    return {
      content: [
        {
          type: "text",
          text: `Command: ${result.command}
Success: ${result.success}
Execution Time: ${result.executionTime}ms
Output:
${result.output}${result.error ? `\nError: ${result.error}` : ''}`,
        },
      ],
    };
  }
}