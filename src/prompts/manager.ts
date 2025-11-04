import { Prompt, PromptMessage } from "@modelcontextprotocol/sdk/types.js";

/**
 * Zyxel Prompts Manager
 * 
 * Manages MCP prompts that provide pre-written templates for common Zyxel switch operations.
 * These prompts help users accomplish specific networking tasks with proper context and examples.
 */
export class ZyxelPromptsManager {
  constructor() {}

  /**
   * List all available prompts for Zyxel switch operations
   */
  async listPrompts(): Promise<{ prompts: Prompt[] }> {
    const prompts: Prompt[] = [
      {
        name: "zyxel_initial_setup",
        description: "Guide for initial switch setup and configuration",
        arguments: [
          {
            name: "switchModel",
            description: "Zyxel switch model (e.g., GS1920-24)",
            required: false,
          },
          {
            name: "managementVlan",
            description: "Management VLAN ID",
            required: false,
          },
        ],
      },
      {
        name: "zyxel_vlan_setup",
        description: "Step-by-step VLAN configuration guide",
        arguments: [
          {
            name: "vlanId",
            description: "VLAN ID to configure",
            required: true,
          },
          {
            name: "vlanName",
            description: "VLAN name/description",
            required: false,
          },
          {
            name: "ports",
            description: "Ports to assign to this VLAN",
            required: false,
          },
        ],
      },
      {
        name: "zyxel_port_configuration",
        description: "Guide for configuring switch ports",
        arguments: [
          {
            name: "portType",
            description: "Port type: access, trunk, or uplink",
            required: true,
          },
          {
            name: "portNumber",
            description: "Port number to configure",
            required: false,
          },
        ],
      },
      {
        name: "zyxel_troubleshooting",
        description: "Network troubleshooting guide using Zyxel tools",
        arguments: [
          {
            name: "issue",
            description: "Type of network issue: connectivity, performance, or configuration",
            required: true,
          },
        ],
      },
      {
        name: "zyxel_security_hardening",
        description: "Security configuration best practices",
        arguments: [
          {
            name: "environment",
            description: "Environment type: enterprise, small-business, or home",
            required: false,
          },
        ],
      },
      {
        name: "zyxel_backup_restore",
        description: "Configuration backup and restore procedures",
        arguments: [
          {
            name: "operation",
            description: "Operation type: backup or restore",
            required: true,
          },
        ],
      },
      {
        name: "zyxel_monitoring_setup",
        description: "Set up monitoring and logging for the switch",
        arguments: [
          {
            name: "logLevel",
            description: "Logging level: basic, detailed, or debug",
            required: false,
          },
        ],
      },
      {
        name: "zyxel_performance_optimization",
        description: "Performance tuning and optimization guide",
        arguments: [
          {
            name: "networkSize",
            description: "Network size: small, medium, or large",
            required: false,
          },
        ],
      },
    ];

    return { prompts };
  }

  /**
   * Get a specific prompt with arguments
   */
  async getPrompt(params: { name: string; arguments?: Record<string, string> }): Promise<{ messages: PromptMessage[] }> {
    const { name, arguments: args = {} } = params;

    switch (name) {
      case "zyxel_initial_setup":
        return this.getInitialSetupPrompt(args);
      
      case "zyxel_vlan_setup":
        return this.getVlanSetupPrompt(args);
      
      case "zyxel_port_configuration":
        return this.getPortConfigurationPrompt(args);
      
      case "zyxel_troubleshooting":
        return this.getTroubleshootingPrompt(args);
      
      case "zyxel_security_hardening":
        return this.getSecurityHardeningPrompt(args);
      
      case "zyxel_backup_restore":
        return this.getBackupRestorePrompt(args);
      
      case "zyxel_monitoring_setup":
        return this.getMonitoringSetupPrompt(args);
      
      case "zyxel_performance_optimization":
        return this.getPerformanceOptimizationPrompt(args);
      
      default:
        throw new Error(`Unknown prompt: ${name}`);
    }
  }

  private getInitialSetupPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const switchModel = args.switchModel || "your Zyxel switch";
    const managementVlan = args.managementVlan || "1";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need help with the initial setup and configuration of ${switchModel}. Please guide me through the essential configuration steps.`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: `I'll help you set up ${switchModel} with essential configuration. Here's a step-by-step guide:

## Initial Setup Checklist

### 1. Connect to the Switch
First, let's establish a connection to your switch:
- Use the \`zyxel_connect\` tool with your switch's IP address
- Default credentials are often admin/admin or admin/1234
- Use management VLAN ${managementVlan} if configured

### 2. Basic System Configuration
1. **Set hostname**: Give your switch a meaningful name
2. **Configure management IP**: Set up a static IP for management
3. **Set system time**: Configure NTP or manual time setting
4. **Create local users**: Set up admin accounts with strong passwords

### 3. Network Configuration
1. **Configure VLANs**: Plan and create necessary VLANs
2. **Set up trunk ports**: Configure uplink ports for VLAN trunking
3. **Configure access ports**: Assign end-user ports to appropriate VLANs
4. **Enable Spanning Tree**: Configure STP to prevent loops

### 4. Security Configuration
1. **Change default passwords**: Update all default credentials
2. **Configure SNMP**: Set up monitoring with secure community strings
3. **Set up logging**: Configure system logging for auditing
4. **Disable unused services**: Turn off unnecessary protocols

### 5. Save Configuration
Use \`zyxel_save_config\` to save your configuration permanently.

Would you like me to help you with any specific step? I can execute the actual commands using the available Zyxel tools.`,
          },
        },
      ],
    };
  }

  private getVlanSetupPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const vlanId = args.vlanId;
    const vlanName = args.vlanName || `VLAN_${vlanId}`;
    const ports = args.ports || "specify which ports";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need to configure VLAN ${vlanId} with name "${vlanName}" and assign it to ${ports}. Please guide me through the VLAN configuration process.`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: `I'll help you configure VLAN ${vlanId} step by step. Here's the complete process:

## VLAN Configuration Guide

### Step 1: Create the VLAN
First, let's create VLAN ${vlanId}:
\`\`\`
Use tool: zyxel_create_vlan
- vlanId: ${vlanId}
- name: "${vlanName}"
\`\`\`

### Step 2: Verify VLAN Creation
Check that the VLAN was created successfully:
\`\`\`
Use tool: zyxel_show_vlan
- vlanId: ${vlanId}
\`\`\`

### Step 3: Configure Port Assignments
Now let's assign ports to this VLAN. For each port, decide the mode:

**For Access Ports (end-user devices):**
\`\`\`
Use tool: zyxel_configure_switchport
- interface: "ethernet 1/X" (replace X with port number)
- mode: "access"
- accessVlan: ${vlanId}
\`\`\`

**For Trunk Ports (connecting to other switches/routers):**
\`\`\`
Use tool: zyxel_configure_switchport
- interface: "ethernet 1/X" (replace X with port number)
- mode: "trunk"
- allowedVlans: "1,${vlanId}" (add other VLANs as needed)
\`\`\`

### Step 4: Verify Configuration
Check the VLAN configuration:
\`\`\`
Use tool: zyxel_show_vlan
Use tool: zyxel_show_interfaces
\`\`\`

### Step 5: Test Connectivity
After configuration:
1. Connect devices to the configured ports
2. Verify devices can communicate within the VLAN
3. Test inter-VLAN routing if configured

### Best Practices:
- Use meaningful VLAN names (${vlanName} is good!)
- Document port assignments
- Test configuration before deploying to production
- Always save configuration when done

Would you like me to execute these commands for you? Just let me know which ports you want to configure.`,
          },
        },
      ],
    };
  }

  private getPortConfigurationPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const portType = args.portType;
    const portNumber = args.portNumber || "X";

    let configGuide = "";
    
    switch (portType.toLowerCase()) {
      case "access":
        configGuide = `
## Access Port Configuration

Access ports connect to end-user devices (computers, phones, printers).

### Configuration Steps:
1. **Enter interface configuration:**
   \`\`\`
   Use tool: zyxel_configure_interface
   - interface: "ethernet 1/${portNumber}"
   - description: "User Workstation"
   - shutdown: false
   \`\`\`

2. **Configure switchport mode:**
   \`\`\`
   Use tool: zyxel_configure_switchport
   - interface: "ethernet 1/${portNumber}"
   - mode: "access"
   - accessVlan: 10 (change to your desired VLAN)
   \`\`\`

3. **Optional security features:**
   - Port security to limit MAC addresses
   - DHCP snooping for security
   - Storm control for broadcast protection

### Best Practices:
- Use descriptive names for ports
- Assign appropriate VLAN based on user type
- Enable port security in secure environments
- Document all port assignments`;
        break;

      case "trunk":
        configGuide = `
## Trunk Port Configuration

Trunk ports carry multiple VLANs, typically used for switch-to-switch connections.

### Configuration Steps:
1. **Configure the interface:**
   \`\`\`
   Use tool: zyxel_configure_interface
   - interface: "ethernet 1/${portNumber}"
   - description: "Trunk to Core Switch"
   - shutdown: false
   \`\`\`

2. **Configure switchport mode:**
   \`\`\`
   Use tool: zyxel_configure_switchport
   - interface: "ethernet 1/${portNumber}"
   - mode: "trunk"
   - allowedVlans: "1,10,20,30" (specify your VLANs)
   \`\`\`

3. **Additional trunk settings:**
   - Configure native VLAN if needed
   - Set up VLAN pruning for efficiency
   - Enable spanning tree protection

### Best Practices:
- Only allow necessary VLANs on trunks
- Use consistent VLAN numbering scheme
- Document trunk connections clearly
- Monitor trunk utilization`;
        break;

      case "uplink":
        configGuide = `
## Uplink Port Configuration

Uplink ports connect to core switches, routers, or service provider equipment.

### Configuration Steps:
1. **Configure high-speed interface:**
   \`\`\`
   Use tool: zyxel_configure_interface
   - interface: "ethernet 1/${portNumber}"
   - description: "Uplink to Core/Router"
   - shutdown: false
   - speed: "1000" (or "auto")
   - duplex: "full"
   \`\`\`

2. **Configure as trunk (typically):**
   \`\`\`
   Use tool: zyxel_configure_switchport
   - interface: "ethernet 1/${portNumber}"
   - mode: "trunk"
   - allowedVlans: "all" (or specify)
   \`\`\`

3. **Spanning Tree configuration:**
   - Set as edge port if connecting to router
   - Configure PortFast for faster convergence
   - Set appropriate priority

### Best Practices:
- Use highest speed ports for uplinks
- Configure redundant uplinks for reliability
- Implement spanning tree protection
- Monitor uplink utilization closely`;
        break;

      default:
        configGuide = `
## General Port Configuration

Please specify the port type: access, trunk, or uplink for specific guidance.

### Common Configuration Options:
- **Speed**: auto, 10, 100, 1000 Mbps
- **Duplex**: auto, half, full
- **Description**: Meaningful port description
- **Shutdown**: Enable or disable the port

### Available Tools:
- \`zyxel_configure_interface\` - Basic interface settings
- \`zyxel_configure_switchport\` - VLAN and switching settings
- \`zyxel_show_interfaces\` - View current configuration`;
    }

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need to configure a ${portType} port on ethernet 1/${portNumber}. Please guide me through the configuration process.`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: configGuide + `

### Verification Steps:
1. **Check interface status:**
   \`\`\`
   Use tool: zyxel_show_interfaces
   - interface: "ethernet 1/${portNumber}"
   \`\`\`

2. **Verify VLAN assignment:**
   \`\`\`
   Use tool: zyxel_show_vlan
   \`\`\`

3. **Test connectivity:**
   - Connect appropriate device
   - Verify link comes up
   - Test data flow

Would you like me to execute these configuration commands for you?`,
          },
        },
      ],
    };
  }

  private getTroubleshootingPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const issue = args.issue;
    
    let troubleshootingSteps = "";
    
    switch (issue.toLowerCase()) {
      case "connectivity":
        troubleshootingSteps = `
## Connectivity Troubleshooting

### Step 1: Physical Layer Check
1. **Check interface status:**
   \`\`\`
   Use tool: zyxel_show_interfaces
   \`\`\`
   - Look for "up/up" status
   - Check for error counters
   - Verify speed/duplex settings

2. **Check cable connections:**
   - Verify all cables are properly seated
   - Test with known-good cables
   - Check for physical damage

### Step 2: Data Link Layer
1. **Check VLAN configuration:**
   \`\`\`
   Use tool: zyxel_show_vlan
   \`\`\`
   - Verify correct VLAN assignment
   - Check port membership

2. **Check MAC address table:**
   \`\`\`
   Use tool: zyxel_show_mac_table
   \`\`\`
   - Verify devices are learning MACs
   - Check for correct port assignments

### Step 3: Network Layer
1. **Check ARP table:**
   \`\`\`
   Use tool: zyxel_show_arp_table
   \`\`\`
   - Verify IP to MAC resolution

2. **Test with ping:**
   \`\`\`
   Use tool: zyxel_ping
   - target: "gateway_ip"
   - count: 5
   \`\`\`

### Step 4: Spanning Tree
1. **Check STP status:**
   \`\`\`
   Use tool: zyxel_show_spanning_tree
   \`\`\`
   - Look for blocking ports
   - Check for topology changes`;
        break;

      case "performance":
        troubleshootingSteps = `
## Performance Troubleshooting

### Step 1: Interface Statistics
1. **Check port statistics:**
   \`\`\`
   Use resource: zyxel://switch/port-statistics
   \`\`\`
   - Look for errors, collisions, drops
   - Check utilization levels
   - Monitor input/output rates

2. **Check for duplex mismatches:**
   \`\`\`
   Use tool: zyxel_show_interfaces
   - detail: true
   \`\`\`

### Step 2: Network Congestion
1. **Identify high-traffic ports:**
   - Monitor bandwidth utilization
   - Look for buffer overruns
   - Check for broadcast storms

2. **Check spanning tree convergence:**
   \`\`\`
   Use tool: zyxel_show_spanning_tree
   \`\`\`
   - Look for frequent topology changes
   - Check for suboptimal paths

### Step 3: Switch Resources
1. **Check CPU and memory:**
   \`\`\`
   Use tool: zyxel_show_system_info
   \`\`\`
   - Monitor CPU utilization
   - Check memory usage
   - Look for resource exhaustion`;
        break;

      case "configuration":
        troubleshootingSteps = `
## Configuration Troubleshooting

### Step 1: Configuration Verification
1. **Check running vs startup config:**
   \`\`\`
   Use resource: zyxel://switch/running-config
   Use resource: zyxel://switch/startup-config
   \`\`\`
   - Compare configurations
   - Look for unsaved changes

2. **Verify VLAN configuration:**
   \`\`\`
   Use tool: zyxel_show_vlan
   \`\`\`
   - Check VLAN existence
   - Verify port assignments

### Step 2: Interface Configuration
1. **Check interface settings:**
   \`\`\`
   Use tool: zyxel_show_interfaces
   \`\`\`
   - Verify IP addresses
   - Check access/trunk modes
   - Validate speed/duplex

### Step 3: Connectivity Validation
1. **Test basic connectivity:**
   \`\`\`
   Use tool: zyxel_ping
   - target: "default_gateway"
   \`\`\`

2. **Check routing table:**
   - Verify default routes
   - Check for missing routes`;
        break;

      default:
        troubleshootingSteps = `
## General Troubleshooting

### Available Diagnostic Tools:
- \`zyxel_show_interfaces\` - Interface status and statistics
- \`zyxel_show_vlan\` - VLAN configuration
- \`zyxel_show_mac_table\` - MAC address learning
- \`zyxel_show_arp_table\` - ARP resolution
- \`zyxel_ping\` - Network connectivity testing
- \`zyxel_show_spanning_tree\` - STP status

### Troubleshooting Methodology:
1. **Define the problem** - What exactly is not working?
2. **Gather information** - Use show commands to collect data
3. **Analyze symptoms** - Look for patterns and correlations
4. **Form hypothesis** - What might be causing the issue?
5. **Test solution** - Make targeted changes
6. **Verify fix** - Confirm the problem is resolved`;
    }

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I'm experiencing ${issue} issues with my Zyxel switch. Can you help me troubleshoot the problem?`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: troubleshootingSteps + `

### Additional Tips:
- Always check the system log for error messages
- Document all findings during troubleshooting
- Make one change at a time
- Test after each change
- Save configuration when issue is resolved

Would you like me to run any of these diagnostic commands to help identify the issue?`,
          },
        },
      ],
    };
  }

  private getSecurityHardeningPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const environment = args.environment || "general";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need to implement security hardening on my Zyxel switch for a ${environment} environment. What security measures should I implement?`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: `I'll help you implement comprehensive security hardening for your Zyxel switch. Here's a security checklist:

## Security Hardening Checklist

### 1. Authentication & Access Control
- **Change default passwords** for all accounts
- **Create strong admin passwords** (12+ characters, mixed case, numbers, symbols)
- **Disable unused accounts** and services
- **Configure privilege levels** appropriately
- **Set session timeouts** for idle connections

### 2. Management Access Security
- **Secure management protocols:**
  - Disable Telnet, use SSH only
  - Use HTTPS for web management
  - Restrict management to specific VLANs
- **Configure access lists** to limit management access
- **Set up secure SNMP** (v3 only) with encryption

### 3. Network Security Features
- **Enable port security** to limit MAC addresses per port
- **Configure DHCP snooping** to prevent rogue DHCP servers
- **Set up dynamic ARP inspection** to prevent ARP spoofing
- **Enable storm control** to prevent broadcast/multicast floods
- **Configure spanning tree security** (BPDU guard, root guard)

### 4. VLAN Security
- **Use separate VLANs** for different user groups
- **Implement VLAN access control**
- **Configure private VLANs** where appropriate
- **Secure management VLAN** with access restrictions

### 5. Logging & Monitoring
- **Enable comprehensive logging:**
  \`\`\`
  Use tool: zyxel_configure_logging
  - level: "informational"
  - facility: "local0"
  \`\`\`
- **Set up log monitoring** for security events
- **Configure SNMP monitoring** for performance and security
- **Regular security audits** of configuration

### 6. Physical Security
- **Secure console access** with strong passwords
- **Lock down unused ports** (shutdown or assign to quarantine VLAN)
- **Physical security** of equipment and cables
- **Environmental monitoring** if available

### 7. Configuration Management
- **Regular configuration backups:**
  \`\`\`
  Use tool: zyxel_show_running_config
  Use tool: zyxel_save_config
  \`\`\`
- **Change control procedures** for configuration updates
- **Configuration version control**
- **Regular security updates** and firmware patches

### 8. Network Segmentation
- **Separate critical systems** into secure VLANs
- **Implement access control lists** between VLANs
- **Use firewalls** for inter-VLAN routing
- **Network isolation** for guest networks

### Implementation Priority:
1. **High Priority**: Password changes, disable unused services
2. **Medium Priority**: VLAN segmentation, port security
3. **Lower Priority**: Advanced monitoring, physical security

Would you like me to help you implement any of these security measures? I can execute the necessary configuration commands.`,
          },
        },
      ],
    };
  }

  private getBackupRestorePrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const operation = args.operation;

    if (operation.toLowerCase() === "backup") {
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: "I need to create a backup of my Zyxel switch configuration. What's the best way to do this?",
            },
          },
          {
            role: "assistant",
            content: {
              type: "text",
              text: `I'll guide you through creating a comprehensive backup of your Zyxel switch configuration:

## Configuration Backup Process

### Step 1: Backup Running Configuration
First, let's get the current running configuration:
\`\`\`
Use tool: zyxel_show_running_config
\`\`\`
Save this output to a file with timestamp: \`config-backup-\${new Date().toISOString().split('T')[0]}.txt\`

### Step 2: Backup Startup Configuration
Get the saved startup configuration:
\`\`\`
Use tool: zyxel_show_startup_config
\`\`\`

### Step 3: Document System Information
Collect system details for restoration context:
\`\`\`
Use tool: zyxel_show_version
Use tool: zyxel_show_system_info
\`\`\`

### Step 4: Network State Documentation
Capture current network state:
\`\`\`
Use resource: zyxel://switch/interfaces
Use resource: zyxel://switch/vlans
Use resource: zyxel://switch/mac-table
\`\`\`

### Step 5: Save Configuration to Startup
Ensure running config is saved:
\`\`\`
Use tool: zyxel_save_config
- confirm: true
\`\`\`

### Best Practices:
- **Schedule regular backups** (daily/weekly)
- **Store backups securely** offsite
- **Test restore procedures** regularly
- **Document backup procedures**
- **Include hardware inventory** with backups
- **Version control** configuration changes

### Backup Checklist:
- [ ] Running configuration saved
- [ ] Startup configuration documented
- [ ] System information recorded
- [ ] Network state captured
- [ ] Backup files secured
- [ ] Backup tested/verified

Would you like me to execute these backup commands for you?`,
            },
          },
        ],
      };
    } else {
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: "I need to restore my Zyxel switch configuration from a backup. How should I proceed?",
            },
          },
          {
            role: "assistant",
            content: {
              type: "text",
              text: `I'll guide you through the configuration restore process safely:

## Configuration Restore Process

### Step 1: Pre-Restore Verification
Before restoring, verify current state:
\`\`\`
Use tool: zyxel_connection_status
Use tool: zyxel_show_version
\`\`\`
Ensure the backup is compatible with current firmware.

### Step 2: Create Current Backup
**IMPORTANT**: Backup current configuration first:
\`\`\`
Use tool: zyxel_show_running_config
\`\`\`
Save this as a rollback option.

### Step 3: Prepare for Restore
1. **Notify users** of potential service interruption
2. **Schedule maintenance window**
3. **Have console access** available
4. **Prepare rollback plan**

### Step 4: Configuration Restore Methods

**Method 1: Manual Configuration Entry**
- Copy configuration commands from backup file
- Apply them using \`zyxel_execute_cli\` tool
- Verify each section before proceeding

**Method 2: File-based Restore (if supported)**
- Upload configuration file to switch
- Use restore command via CLI

### Step 5: Post-Restore Verification
After restoration, verify functionality:
\`\`\`
Use tool: zyxel_show_running_config
Use tool: zyxel_show_interfaces
Use tool: zyxel_show_vlan
Use tool: zyxel_ping
- target: "gateway_ip"
\`\`\`

### Step 6: Save and Document
Save the restored configuration:
\`\`\`
Use tool: zyxel_save_config
- confirm: true
\`\`\`

### Safety Precautions:
- **Always backup current config** before restore
- **Test in lab environment** if possible
- **Have console access** during restore
- **Apply changes incrementally**
- **Verify each step** before proceeding
- **Have rollback plan ready**

### Rollback Plan:
If issues occur:
1. **Stop the restore process**
2. **Apply rollback configuration**
3. **Verify network connectivity**
4. **Investigate and retry**

Would you like me to help you verify compatibility and begin the restore process?`,
            },
          },
        ],
      };
    }
  }

  private getMonitoringSetupPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const logLevel = args.logLevel || "basic";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I want to set up monitoring and logging for my Zyxel switch with ${logLevel} logging level. What should I configure?`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: `I'll help you set up comprehensive monitoring and logging for your Zyxel switch:

## Monitoring and Logging Setup

### Step 1: System Logging Configuration
Configure logging based on ${logLevel} level:

**Basic Logging:**
- System events and errors
- Interface up/down events
- Authentication attempts

**Detailed Logging:**
- Configuration changes
- VLAN modifications
- Spanning tree changes

**Debug Logging:**
- Protocol debugging
- Detailed packet information
- Troubleshooting data

### Step 2: SNMP Monitoring Setup
Configure SNMP for network monitoring:
1. **Enable SNMP v3** (secure)
2. **Set community strings** (if using v2c)
3. **Configure trap destinations**
4. **Set up monitoring intervals**

### Step 3: Performance Monitoring
Monitor key performance metrics:
\`\`\`
Use resource: zyxel://switch/port-statistics
\`\`\`
Track:
- Interface utilization
- Error rates
- Collision counters
- Buffer usage

### Step 4: Regular Health Checks
Set up automated monitoring:
\`\`\`
Use tool: zyxel_show_system_info
Use resource: zyxel://switch/interfaces
Use resource: zyxel://switch/spanning-tree
\`\`\`

### Step 5: Alerting Configuration
Configure alerts for:
- Interface failures
- High CPU/memory usage
- Security violations
- Configuration changes
- Power supply issues

### Step 6: Log Management
Set up proper log handling:
- **Remote syslog server** for centralized logging
- **Log rotation** to prevent disk full
- **Log analysis tools** for pattern detection
- **Secure log transmission** (encrypted)

### Monitoring Checklist:
- [ ] System logging configured
- [ ] SNMP monitoring enabled
- [ ] Performance baselines established
- [ ] Alert thresholds set
- [ ] Remote logging configured
- [ ] Monitoring tools integrated

### Key Metrics to Monitor:
1. **Availability**: Interface up/down status
2. **Performance**: Bandwidth utilization, latency
3. **Errors**: Packet drops, CRC errors, collisions
4. **Security**: Authentication failures, MAC violations
5. **Resources**: CPU, memory, temperature

### Recommended Tools:
- **SNMP managers**: LibreNMS, PRTG, SolarWinds
- **Log analyzers**: ELK Stack, Splunk, Graylog
- **Network monitors**: Nagios, Zabbix, PRTG

Would you like me to help configure any specific monitoring features?`,
          },
        },
      ],
    };
  }

  private getPerformanceOptimizationPrompt(args: Record<string, string>): { messages: PromptMessage[] } {
    const networkSize = args.networkSize || "medium";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need to optimize the performance of my Zyxel switch for a ${networkSize} network. What optimizations should I implement?`,
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: `I'll help you optimize your Zyxel switch performance for a ${networkSize} network:

## Performance Optimization Guide

### Step 1: Interface Optimization
Optimize interface settings:
\`\`\`
Use tool: zyxel_show_interfaces
- detail: true
\`\`\`

**Key optimizations:**
- **Auto-negotiation**: Enable for copper, consider manual for fiber
- **Flow control**: Configure appropriately for high-traffic ports
- **Jumbo frames**: Enable if supported by all devices
- **Full duplex**: Ensure all links are full duplex

### Step 2: VLAN Optimization
Optimize VLAN configuration:
- **Minimize VLAN count** where possible
- **Use VLAN pruning** on trunk ports
- **Optimize VLAN assignments** for traffic patterns
- **Consider voice VLANs** for QoS optimization

### Step 3: Spanning Tree Optimization
Configure STP for best performance:
\`\`\`
Use tool: zyxel_show_spanning_tree
\`\`\`

**Optimizations:**
- **Rapid STP (RSTP)**: Use instead of classic STP
- **PortFast**: Enable on access ports
- **BPDU Guard**: Protect against loops
- **Root bridge placement**: Optimize for traffic flows

### Step 4: QoS Configuration
Implement Quality of Service:
- **Traffic classification**: Identify critical traffic
- **Queue scheduling**: Configure appropriate algorithms
- **Rate limiting**: Control bandwidth per port/VLAN
- **Priority marking**: Use DSCP/CoS appropriately

### Step 5: Buffer Management
Optimize switch buffers:
- **Buffer allocation**: Adjust for traffic patterns
- **Queue depths**: Configure based on network characteristics
- **Flow control**: Use when appropriate
- **Congestion avoidance**: Implement WRED if available

### Performance Monitoring:
\`\`\`
Use resource: zyxel://switch/port-statistics
\`\`\`

**Key metrics:**
- **Utilization**: Keep below 70% sustained
- **Error rates**: Should be less than 0.01%
- **Queue depths**: Monitor for congestion
- **CPU usage**: Keep below 80%

### Network Size Specific Recommendations:

**Small Network (< 50 devices):**
- Basic STP configuration
- Simple VLAN structure
- Minimal QoS requirements

**Medium Network (50-200 devices):**
- RSTP with optimized topology
- Segmented VLANs for security/performance
- Basic QoS for voice/video

**Large Network (200+ devices):**
- MST for complex topologies
- Detailed QoS policies
- Advanced monitoring and alerting
- Link aggregation for high bandwidth

### Performance Checklist:
- [ ] All interfaces at optimal speed/duplex
- [ ] Spanning tree optimized
- [ ] VLANs properly configured
- [ ] QoS policies implemented
- [ ] Monitoring in place
- [ ] Baselines established

### Regular Maintenance:
- **Monitor performance metrics** weekly
- **Review error counters** daily
- **Check for software updates** monthly
- **Optimize based on usage patterns**

Would you like me to help implement any of these optimizations or check current performance metrics?`,
          },
        },
      ],
    };
  }
}