package com.example.sdwan.dto;

import java.util.List;

public record OverviewResponse(
        String organizationName,
        long totalSites,
        long totalDevices,
        long healthySites,
        long degradedSites,
        long downSites,
        long onlineDevices,
        long offlineDevices,
        List<SiteSnapshotDto> sites
) {
}
