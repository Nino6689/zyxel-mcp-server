import { Resource } from "@modelcontextprotocol/sdk/types.js";
import { ZyxelCLIHandler } from "../cli/handler.js";

/**
 * Zyxel Resources Manager
 * 
 * Manages MCP resources that provide read-only access to Zyxel switch information.
 * Resources allow AI applications to access current switch state and configuration data.
 */
export class ZyxelResourcesManager {
  constructor(private cliHandler: ZyxelCLIHandler) {}

  /**
   * List all available resources for Zyxel switch information
   */
  async listResources(): Promise<{ resources: Resource[] }> {
    const resources: Resource[] = [
      {
        uri: "zyxel://switch/version",
        name: "Switch Version Information",
        description: "System version, model, and hardware information",
        mimeType: "text/plain",
      },
      {
        uri: "zyxel://switch/running-config",
        name: "Running Configuration",
        description: "Current running configuration of the switch",
        mimeType: "text/plain",
      },
      {
        uri: "zyxel://switch/startup-config",
        name: "Startup Configuration", 
        description: "Saved startup configuration of the switch",
        mimeType: "text/plain",
      },
      {
        uri: "zyxel://switch/interfaces",
        name: "Interface Status",
        description: "Status and configuration of all switch interfaces",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/vlans",
        name: "VLAN Information",
        description: "VLAN configuration and membership information",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/mac-table",
        name: "MAC Address Table",
        description: "Dynamic and static MAC address table entries",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/arp-table",
        name: "ARP Table",
        description: "ARP table entries showing IP to MAC address mappings",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/spanning-tree",
        name: "Spanning Tree Information",
        description: "Spanning Tree Protocol status and configuration",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/system-log",
        name: "System Log",
        description: "Recent system log entries and events",
        mimeType: "text/plain",
      },
      {
        uri: "zyxel://switch/port-statistics",
        name: "Port Statistics",
        description: "Traffic statistics for all switch ports",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://switch/connection-status",
        name: "Connection Status",
        description: "Current MCP connection status to the switch",
        mimeType: "application/json",
      },
      {
        uri: "zyxel://documentation/cli-reference",
        name: "CLI Reference",
        description: "Quick reference for common Zyxel CLI commands",
        mimeType: "text/markdown",
      },
    ];

    return { resources };
  }

  /**
   * Read a specific resource
   */
  async readResource(params: { uri: string }): Promise<any> {
    const { uri } = params;

    try {
      switch (uri) {
        case "zyxel://switch/version":
          return await this.getVersionResource();
        
        case "zyxel://switch/running-config":
          return await this.getRunningConfigResource();
        
        case "zyxel://switch/startup-config":
          return await this.getStartupConfigResource();
        
        case "zyxel://switch/interfaces":
          return await this.getInterfacesResource();
        
        case "zyxel://switch/vlans":
          return await this.getVlansResource();
        
        case "zyxel://switch/mac-table":
          return await this.getMacTableResource();
        
        case "zyxel://switch/arp-table":
          return await this.getArpTableResource();
        
        case "zyxel://switch/spanning-tree":
          return await this.getSpanningTreeResource();
        
        case "zyxel://switch/system-log":
          return await this.getSystemLogResource();
        
        case "zyxel://switch/port-statistics":
          return await this.getPortStatisticsResource();
        
        case "zyxel://switch/connection-status":
          return await this.getConnectionStatusResource();
        
        case "zyxel://documentation/cli-reference":
          return await this.getCliReferenceResource();
        
        default:
          throw new Error(`Unknown resource: ${uri}`);
      }
    } catch (error) {
      return {
        contents: [
          {
            uri,
            mimeType: "text/plain",
            text: `Error reading resource: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
      };
    }
  }

  private async getVersionResource() {
    const result = await this.cliHandler.executeRawCommand("show version");
    return {
      contents: [
        {
          uri: "zyxel://switch/version",
          mimeType: "text/plain",
          text: result.output,
        },
      ],
    };
  }

  private async getRunningConfigResource() {
    const result = await this.cliHandler.executeRawCommand("show running-config");
    return {
      contents: [
        {
          uri: "zyxel://switch/running-config",
          mimeType: "text/plain",
          text: result.output,
        },
      ],
    };
  }

  private async getStartupConfigResource() {
    const result = await this.cliHandler.executeRawCommand("show startup-config");
    return {
      contents: [
        {
          uri: "zyxel://switch/startup-config",
          mimeType: "text/plain",
          text: result.output,
        },
      ],
    };
  }

  private async getInterfacesResource() {
    const result = await this.cliHandler.executeRawCommand("show interfaces");
    
    // Parse interface information into structured format
    const interfaces = this.parseInterfaceOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/interfaces",
          mimeType: "application/json",
          text: JSON.stringify(interfaces, null, 2),
        },
      ],
    };
  }

  private async getVlansResource() {
    const result = await this.cliHandler.executeRawCommand("show vlan");
    
    // Parse VLAN information into structured format
    const vlans = this.parseVlanOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/vlans",
          mimeType: "application/json",
          text: JSON.stringify(vlans, null, 2),
        },
      ],
    };
  }

  private async getMacTableResource() {
    const result = await this.cliHandler.executeRawCommand("show mac address-table");
    
    // Parse MAC table into structured format
    const macTable = this.parseMacTableOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/mac-table",
          mimeType: "application/json",
          text: JSON.stringify(macTable, null, 2),
        },
      ],
    };
  }

  private async getArpTableResource() {
    const result = await this.cliHandler.executeRawCommand("show arp");
    
    // Parse ARP table into structured format
    const arpTable = this.parseArpTableOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/arp-table",
          mimeType: "application/json",
          text: JSON.stringify(arpTable, null, 2),
        },
      ],
    };
  }

  private async getSpanningTreeResource() {
    const result = await this.cliHandler.executeRawCommand("show spanning-tree");
    
    // Parse spanning tree information into structured format
    const spanningTree = this.parseSpanningTreeOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/spanning-tree",
          mimeType: "application/json",
          text: JSON.stringify(spanningTree, null, 2),
        },
      ],
    };
  }

  private async getSystemLogResource() {
    const result = await this.cliHandler.executeRawCommand("show log");
    return {
      contents: [
        {
          uri: "zyxel://switch/system-log",
          mimeType: "text/plain",
          text: result.output,
        },
      ],
    };
  }

  private async getPortStatisticsResource() {
    const result = await this.cliHandler.executeRawCommand("show interfaces statistics");
    
    // Parse port statistics into structured format
    const statistics = this.parsePortStatisticsOutput(result.output);
    
    return {
      contents: [
        {
          uri: "zyxel://switch/port-statistics",
          mimeType: "application/json",
          text: JSON.stringify(statistics, null, 2),
        },
      ],
    };
  }

  private async getConnectionStatusResource() {
    const status = this.cliHandler.getConnectionStatus();
    
    return {
      contents: [
        {
          uri: "zyxel://switch/connection-status",
          mimeType: "application/json",
          text: JSON.stringify({
            connected: status.connected,
            mode: status.mode,
            host: status.config?.host,
            port: status.config?.port,
            protocol: status.config?.protocol,
            lastConnected: status.connected ? new Date().toISOString() : null,
          }, null, 2),
        },
      ],
    };
  }

  private async getCliReferenceResource() {
    const cliReference = `# Zyxel Switch CLI Reference

## Connection Commands
- \`zyxel_connect\` - Connect to switch
- \`zyxel_disconnect\` - Disconnect from switch
- \`zyxel_connection_status\` - Check connection status

## System Information
- \`show version\` - Display system version
- \`show system\` - Display system information
- \`show memory\` - Display memory usage
- \`show cpu\` - Display CPU usage

## Configuration Management
- \`show running-config\` - Display current configuration
- \`show startup-config\` - Display saved configuration
- \`copy running-config startup-config\` - Save configuration
- \`configure terminal\` - Enter configuration mode

## Interface Management
- \`show interfaces\` - Display interface status
- \`interface <name>\` - Configure specific interface
- \`shutdown\` / \`no shutdown\` - Disable/enable interface
- \`description <text>\` - Set interface description

## VLAN Management
- \`show vlan\` - Display VLAN information
- \`vlan <id>\` - Create or configure VLAN
- \`name <name>\` - Set VLAN name
- \`switchport mode access|trunk\` - Set port mode
- \`switchport access vlan <id>\` - Set access VLAN
- \`switchport trunk allowed vlan <list>\` - Set allowed VLANs

## MAC Address Table
- \`show mac address-table\` - Display MAC table
- \`clear mac address-table dynamic\` - Clear dynamic entries

## Monitoring
- \`show arp\` - Display ARP table
- \`show spanning-tree\` - Display STP information
- \`ping <target>\` - Ping remote host
- \`show log\` - Display system log

## Common Parameters
- \`interface ethernet 1/1\` - Ethernet interface 1 port 1
- \`vlan 10\` - VLAN ID 10
- \`count 5\` - Repeat command 5 times
- \`size 64\` - Packet size 64 bytes

## Privilege Levels
- **User**: Basic show commands
- **Privilege**: Extended show commands, ping
- **Config**: Configuration commands
`;

    return {
      contents: [
        {
          uri: "zyxel://documentation/cli-reference",
          mimeType: "text/markdown",
          text: cliReference,
        },
      ],
    };
  }

  // Parsing helper methods
  private parseInterfaceOutput(output: string): any {
    const interfaces: any[] = [];
    const lines = output.split('\n').filter(line => line.trim());
    
    // Mock parser - in production, implement actual parsing logic
    for (const line of lines) {
      if (line.includes('eth')) {
        const parts = line.split(/\s+/);
        if (parts.length >= 3) {
          interfaces.push({
            name: parts[0],
            status: parts[1],
            protocol: parts[2],
            description: parts.slice(3).join(' ') || '',
          });
        }
      }
    }
    
    return { interfaces, timestamp: new Date().toISOString() };
  }

  private parseVlanOutput(output: string): any {
    const vlans: any[] = [];
    const lines = output.split('\n').filter(line => line.trim());
    
    // Mock parser - in production, implement actual parsing logic
    for (const line of lines) {
      const parts = line.split(/\s+/);
      if (parts.length >= 3 && /^\d+$/.test(parts[0])) {
        vlans.push({
          id: parseInt(parts[0]),
          name: parts[1],
          status: parts[2],
          ports: parts.slice(3).join(' ').split(',').map(p => p.trim()).filter(p => p),
        });
      }
    }
    
    return { vlans, timestamp: new Date().toISOString() };
  }

  private parseMacTableOutput(output: string): any {
    const entries: any[] = [];
    const lines = output.split('\n').filter(line => line.trim());
    
    // Mock parser - in production, implement actual parsing logic
    for (const line of lines) {
      const parts = line.split(/\s+/);
      if (parts.length >= 4 && parts[0].includes(':')) {
        entries.push({
          macAddress: parts[0],
          type: parts[1],
          vlan: parts[2],
          port: parts[3],
        });
      }
    }
    
    return { entries, timestamp: new Date().toISOString() };
  }

  private parseArpTableOutput(output: string): any {
    const entries: any[] = [];
    const lines = output.split('\n').filter(line => line.trim());
    
    // Mock parser for ARP table
    return { entries, timestamp: new Date().toISOString() };
  }

  private parseSpanningTreeOutput(output: string): any {
    // Mock parser for spanning tree information
    return { 
      instances: [],
      rootBridge: null,
      localBridge: null,
      timestamp: new Date().toISOString()
    };
  }

  private parsePortStatisticsOutput(output: string): any {
    const ports: any[] = [];
    
    // Mock parser for port statistics
    return { ports, timestamp: new Date().toISOString() };
  }
}