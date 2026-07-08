package com.example.sdwan.dto;

import com.example.sdwan.domain.SiteStatus;

public record SiteSnapshotDto(
        String id,
        String name,
        SiteStatus status,
        long totalDevices,
        long onlineDevices,
        long offlineDevices
) {
}
