# Usage Examples

This document provides comprehensive examples of how to use the Zyxel Switch MCP Server in various scenarios.

## Basic Setup and Connection

### 1. Initial Connection
```
User: "Connect to my Zyxel switch at 192.168.1.1 with username admin and password mypassword"

MCP Response: Uses zyxel_connect tool
```

### 2. Check Connection Status
```
User: "Is the switch still connected?"

MCP Response: Uses zyxel_connection_status tool
```

## System Information and Monitoring

### 3. System Version Information
```
User: "Show me the switch version and hardware information"

Expected Output:
Model: GS1920-24HPV2
Hardware Version: A1
Firmware Version: V2.70(AAIG.2)C0
Serial Number: S240F01234567
Boot Loader Version: 1.00(AAIG.0)
System Up Time: 15 days, 8 hours, 32 minutes
```

### 4. Running Configuration
```
User: "Display the current running configuration"

Expected Output: Complete switch configuration including VLANs, interfaces, and system settings
```

### 5. System Information Summary
```
User: "Give me a summary of the switch status"

Expected Output: CPU usage, memory usage, temperature, fan status, power consumption
```

## Interface Management

### 6. View All Interfaces
```
User: "Show me all interface status and configuration"

Expected Output:
Port    Name     Status    VLAN    Duplex  Speed   Type
-----------------------------------------------------
1       Server1  Up        100     Full    1000    1000Base-T
2       Server2  Down      1       Auto    Auto    1000Base-T
...
```

### 7. Configure Interface
```
User: "Configure interface ethernet 1/1 as access port on VLAN 100 with description 'Web Server'"

MCP Actions:
- Sets switchport mode to access
- Assigns VLAN 100
- Sets port description
```

### 8. Interface Statistics
```
User: "Show interface statistics for port ethernet 1/5"

Expected Output: RX/TX packets, bytes, errors, discards, utilization
```

## VLAN Management

### 9. View VLAN Information
```
User: "Show me all configured VLANs"

Expected Output:
VLAN ID  Name        Status    Ports
------------------------------------
1        Default     Active    1-24
100      Servers     Active    1-4
200      Guests      Active    5-8
```

### 10. Create VLAN
```
User: "Create VLAN 300 named 'IoT_Devices'"

MCP Actions:
- Creates VLAN 300
- Sets name to "IoT_Devices"
- Activates the VLAN
```

### 11. Assign Ports to VLAN
```
User: "Add ports 10-15 to VLAN 300 as access ports"

MCP Actions:
- Configures ports 10-15 as access ports
- Assigns them to VLAN 300
```

### 12. Configure Trunk Port
```
User: "Configure port 24 as a trunk allowing VLANs 100,200,300"

MCP Actions:
- Sets switchport mode to trunk
- Configures allowed VLANs
- Sets native VLAN if specified
```

## Network Monitoring

### 13. MAC Address Table
```
User: "Show me the MAC address table"

Expected Output:
VLAN  MAC Address        Type     Port    Age
---------------------------------------------
100   00:11:22:33:44:55  Dynamic  1       5
100   00:66:77:88:99:AA  Dynamic  2       10
```

### 14. ARP Table
```
User: "Display the ARP table"

Expected Output:
IP Address       MAC Address        VLAN  Port  Age
---------------------------------------------------
192.168.1.10     00:11:22:33:44:55  100   1     300
192.168.1.20     00:66:77:88:99:AA  100   2     150
```

### 15. Port Utilization
```
User: "Show me which ports have the highest traffic"

MCP Response: Analyzes interface statistics and reports busiest ports
```

## Troubleshooting Scenarios

### 16. Connectivity Test
```
User: "Test connectivity to 192.168.1.100 from the switch"

MCP Actions:
- Uses zyxel_ping tool
- Reports success/failure and latency
```

### 17. Port Status Troubleshooting
```
User: "Why is port ethernet 1/5 showing as down?"

MCP Actions:
- Checks interface configuration
- Verifies cable connection status
- Reports link speed/duplex mismatches
- Suggests troubleshooting steps
```

### 18. VLAN Connectivity Issues
```
User: "Devices in VLAN 100 can't communicate with VLAN 200"

MCP Response: 
- Checks VLAN configurations
- Verifies routing/gateway settings
- Suggests inter-VLAN routing configuration
```

## Advanced Configuration

### 19. Port Channel Configuration
```
User: "Create a link aggregation group with ports 21-22"

MCP Actions:
- Creates port-channel interface
- Adds physical ports to the group
- Configures load balancing method
```

### 20. Spanning Tree Information
```
User: "Show spanning tree status for all VLANs"

Expected Output: Root bridge, port states, costs, priorities for each VLAN
```

### 21. LLDP Neighbor Discovery
```
User: "Show me what devices are connected to each port using LLDP"

Expected Output:
Port  Neighbor Device    Neighbor Port    System Name
-----------------------------------------------------
1     Server01           eth0             web-server-01
2     Switch02           1/0/24           access-switch-02
```

## Security and Access Control

### 22. User Authentication Status
```
User: "Show authentication configuration and active users"

Expected Output: AAA settings, logged-in users, privilege levels
```

### 23. Port Security
```
User: "Enable port security on port 5 with maximum 2 MAC addresses"

MCP Actions:
- Enables port security
- Sets MAC address limit
- Configures violation action
```

### 24. Access Control Lists
```
User: "Show all configured access control lists"

Expected Output: ACL names, rules, applied interfaces
```

## Maintenance Operations

### 25. Save Configuration
```
User: "Save the current configuration to startup config"

MCP Actions:
- Uses zyxel_save_config tool
- Confirms successful save operation
```

### 26. Configuration Backup
```
User: "Show me the startup configuration for backup purposes"

Expected Output: Complete startup configuration text
```

### 27. System Logs
```
User: "Show recent system log entries"

Expected Output: Recent log entries with timestamps and severity levels
```

## Bulk Operations

### 28. Multiple VLAN Creation
```
User: "Create VLANs 401-410 with names Data_401 through Data_410"

MCP Actions:
- Creates 10 VLANs with sequential naming
- Reports success/failure for each
```

### 29. Port Range Configuration
```
User: "Configure ports 1-8 as access ports on VLAN 100 with PoE enabled"

MCP Actions:
- Configures multiple ports simultaneously
- Sets VLAN membership
- Enables PoE if supported
```

### 30. Interface Description Update
```
User: "Set descriptions for ports 1-4 as 'Server Port 1' through 'Server Port 4'"

MCP Actions:
- Updates port descriptions in sequence
- Confirms changes applied
```

## Integration Examples

### 31. Network Documentation
```
User: "Generate a network diagram showing all VLANs and port assignments"

MCP Response: 
- Gathers VLAN and interface information
- Creates structured data for visualization
- Suggests documentation format
```

### 32. Change Management
```
User: "What changes were made to the configuration since last backup?"

MCP Actions:
- Compares running vs startup config
- Highlights differences
- Reports configuration drift
```

### 33. Capacity Planning
```
User: "Which ports are approaching capacity limits?"

MCP Response:
- Analyzes interface utilization
- Identifies high-traffic ports
- Suggests upgrade recommendations
```

## Error Handling Examples

### 34. Invalid VLAN Operation
```
User: "Delete VLAN 1"

MCP Response: "Error: Cannot delete VLAN 1 as it is the default VLAN and is required for switch operation."
```

### 35. Port Already in Use
```
User: "Add port 5 to port-channel 2"

MCP Response: "Error: Port ethernet 1/5 is already a member of port-channel 1. Remove it first or specify a different port."
```

### 36. Privilege Level Issues
```
User: "Configure global settings"

MCP Response: "Error: Insufficient privileges. Current user level: 1, Required level: 15. Please log in with administrative credentials."
```

## Best Practices

### 37. Pre-Change Verification
```
User: "Before I make VLAN changes, show me current port assignments"

MCP Response: Provides current VLAN membership table for reference
```

### 38. Change Confirmation
```
User: "After VLAN configuration, verify that devices in VLAN 100 can still communicate"

MCP Actions:
- Tests connectivity within VLAN
- Verifies gateway accessibility
- Reports status
```

### 39. Configuration Validation
```
User: "Check if the current configuration follows best practices"

MCP Response:
- Reviews VLAN design
- Checks security settings
- Suggests improvements
```

---

These examples demonstrate the comprehensive capabilities of the Zyxel Switch MCP Server. The server understands natural language requests and translates them into appropriate CLI commands for your Zyxel switch hardware.