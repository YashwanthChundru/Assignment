package com.example.sdwan.domain;

public record DevicePort(
        String name,
        String ipAddress,
        PortStatus status,
        boolean wan
) {
}
