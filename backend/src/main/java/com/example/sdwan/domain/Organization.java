package com.example.sdwan.domain;

import java.util.List;

public record Organization(
        String id,
        String name,
        List<Site> sites
) {
    public long totalDeviceCount() {
        return sites.stream().mapToLong(site -> site.devices().size()).sum();
    }

    public long healthySiteCount() {
        return sites.stream().filter(site -> site.status() == SiteStatus.HEALTHY).count();
    }

    public long degradedSiteCount() {
        return sites.stream().filter(site -> site.status() == SiteStatus.DEGRADED).count();
    }

    public long downSiteCount() {
        return sites.stream().filter(site -> site.status() == SiteStatus.DOWN).count();
    }

    public long onlineDeviceCount() {
        return sites.stream().mapToLong(Site::onlineDeviceCount).sum();
    }

    public long offlineDeviceCount() {
        return sites.stream().mapToLong(Site::offlineDeviceCount).sum();
    }
}
