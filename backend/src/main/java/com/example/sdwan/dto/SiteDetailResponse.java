package com.example.sdwan.dto;

import com.example.sdwan.domain.SiteStatus;

import java.util.List;

public record SiteDetailResponse(
        String id,
        String name,
        SiteStatus status,
        long totalDevices,
        long onlineDevices,
        long offlineDevices,
        List<DeviceSummaryDto> devices
) {
}
