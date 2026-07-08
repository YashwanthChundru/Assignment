package com.example.sdwan.dto;

import com.example.sdwan.domain.DeviceStatus;

import java.util.List;

public record DeviceDetailResponse(
        String id,
        String name,
        String role,
        DeviceStatus status,
        String uptime,
        String systemIp,
        String model,
        SiteRefDto site,
        List<PortDto> wanPorts,
        List<PortDto> lanPorts
) {
}
