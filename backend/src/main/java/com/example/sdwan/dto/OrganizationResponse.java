package com.example.sdwan.dto;

import java.util.List;

public record OrganizationResponse(
        String id,
        String name,
        long totalSites,
        long healthySites,
        long degradedSites,
        long downSites,
        long totalDevices,
        List<SiteSnapshotDto> sites
) {
}
