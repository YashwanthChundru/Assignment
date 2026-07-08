package com.example.sdwan.domain;

import java.util.List;

public record Device(
        String id,
        String name,
        String siteId,
        String role,
        DeviceStatus status,
        String uptime,
        String systemIp,
        String model,
        List<DevicePort> ports
) {
    public List<DevicePort> wanPorts() {
        return ports.stream().filter(DevicePort::wan).toList();
    }

    public List<DevicePort> lanPorts() {
        return ports.stream().filter(port -> !port.wan()).toList();
    }
}
