package com.example.sdwan.dto;

import com.example.sdwan.domain.DeviceStatus;

public record DeviceSummaryDto(
        String id,
        String name,
        String role,
        DeviceStatus status,
        String uptime,
        String systemIp,
        String model
) {
}
