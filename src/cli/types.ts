import { z } from "zod";

/**
 * Zyxel CLI Command Categories
 * These represent the main command groups available in Zyxel switches
 */
export enum ZyxelCommandCategory {
  SYSTEM = "system",
  INTERFACE = "interface", 
  VLAN = "vlan",
  SPANNING_TREE = "spanning-tree",
  LACP = "lacp",
  QOS = "qos",
  SECURITY = "security",
  MONITORING = "monitoring",
  ROUTING = "routing",
  MULTICAST = "multicast",
  SNMP = "snmp",
  ACL = "acl",
  DHCP = "dhcp",
  DNS = "dns",
  LOGGING = "logging",
  TIME = "time",
  AAA = "aaa"
}

/**
 * Common Zyxel CLI command structure
 */
export const ZyxelCommandSchema = z.object({
  category: z.nativeEnum(ZyxelCommandCategory),
  command: z.string(),
  subcommand: z.string().optional(),
  parameters: z.record(z.any()).optional(),
  description: z.string(),
  privilegeLevel: z.enum(["user", "privilege", "config"]).default("user"),
  requiresConfirmation: z.boolean().default(false),
});

export type ZyxelCommand = z.infer<typeof ZyxelCommandSchema>;

/**
 * CLI execution result structure
 */
export const ZyxelCLIResultSchema = z.object({
  success: z.boolean(),
  command: z.string(),
  output: z.string(),
  error: z.string().optional(),
  timestamp: z.string(),
  executionTime: z.number(),
});

export type ZyxelCLIResult = z.infer<typeof ZyxelCLIResultSchema>;

/**
 * Connection configuration for Zyxel switches
 */
export const ZyxelConnectionConfigSchema = z.object({
  host: z.string(),
  port: z.number().default(23), // Telnet default
  username: z.string(),
  password: z.string(),
  enablePassword: z.string().optional(),
  protocol: z.enum(["telnet", "ssh"]).default("telnet"),
  timeout: z.number().default(30000),
});

export type ZyxelConnectionConfig = z.infer<typeof ZyxelConnectionConfigSchema>;

/**
 * Interface types commonly found in Zyxel switches
 */
export enum ZyxelInterfaceType {
  ETHERNET = "ethernet",
  GIGABIT_ETHERNET = "gigabit-ethernet",
  TEN_GIGABIT_ETHERNET = "ten-gigabit-ethernet",
  PORT_CHANNEL = "port-channel",
  VLAN = "vlan",
  LOOPBACK = "loopback",
  MANAGEMENT = "management"
}

/**
 * Common CLI command patterns for Zyxel switches
 */
export const ZYXEL_CLI_PATTERNS = {
  // Configuration mode commands
  CONFIG_TERMINAL: "configure terminal",
  EXIT: "exit",
  END: "end",
  
  // Show commands
  SHOW_VERSION: "show version",
  SHOW_RUNNING_CONFIG: "show running-config", 
  SHOW_STARTUP_CONFIG: "show startup-config",
  SHOW_INTERFACES: "show interfaces",
  SHOW_VLAN: "show vlan",
  SHOW_MAC_TABLE: "show mac address-table",
  SHOW_ARP_TABLE: "show arp",
  SHOW_SPANNING_TREE: "show spanning-tree",
  
  // Interface configuration
  INTERFACE: "interface",
  SHUTDOWN: "shutdown",
  NO_SHUTDOWN: "no shutdown",
  DESCRIPTION: "description",
  
  // VLAN commands
  VLAN_DATABASE: "vlan database",
  VLAN_CREATE: "vlan",
  SWITCHPORT_MODE: "switchport mode",
  SWITCHPORT_ACCESS_VLAN: "switchport access vlan",
  SWITCHPORT_TRUNK_ALLOWED_VLAN: "switchport trunk allowed vlan",
  
  // Save configuration
  COPY_RUNNING_STARTUP: "copy running-config startup-config",
  WRITE_MEMORY: "write memory",
} as const;

/**
 * Error codes for Zyxel CLI operations
 */
export enum ZyxelCLIErrorCode {
  CONNECTION_FAILED = "CONNECTION_FAILED",
  AUTHENTICATION_FAILED = "AUTHENTICATION_FAILED", 
  COMMAND_FAILED = "COMMAND_FAILED",
  TIMEOUT = "TIMEOUT",
  INVALID_COMMAND = "INVALID_COMMAND",
  PRIVILEGE_ERROR = "PRIVILEGE_ERROR",
  CONFIGURATION_ERROR = "CONFIGURATION_ERROR"
}

/**
 * Zyxel CLI error structure
 */
export const ZyxelCLIErrorSchema = z.object({
  code: z.nativeEnum(ZyxelCLIErrorCode),
  message: z.string(),
  command: z.string().optional(),
  details: z.record(z.any()).optional(),
});

export type ZyxelCLIErrorData = z.infer<typeof ZyxelCLIErrorSchema>;

/**
 * Zyxel CLI Error class
 */
export class ZyxelCLIError extends Error {
  public readonly code: ZyxelCLIErrorCode;
  public readonly command?: string;
  public readonly details?: Record<string, any>;

  constructor(data: ZyxelCLIErrorData) {
    super(data.message);
    this.name = "ZyxelCLIError";
    this.code = data.code;
    this.command = data.command;
    this.details = data.details;
  }
}