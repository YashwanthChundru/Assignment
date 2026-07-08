package com.example.sdwan.dto;

import com.example.sdwan.domain.PortStatus;

public record PortDto(
        String name,
        String ipAddress,
        PortStatus status
) {
}
