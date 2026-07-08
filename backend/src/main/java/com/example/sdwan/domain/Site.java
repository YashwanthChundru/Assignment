package com.example.sdwan.domain;

import java.util.List;

public record Site(
        String id,
        String name,
        List<Device> devices
) {
    public SiteStatus status() {
        long online = devices.stream().filter(d -> d.status() == DeviceStatus.ONLINE).count();
        if (online == devices.size()) {
            return SiteStatus.HEALTHY;
        }
        if (online == 0) {
            return SiteStatus.DOWN;
        }
        return SiteStatus.DEGRADED;
    }

    public long onlineDeviceCount() {
        return devices.stream().filter(d -> d.status() == DeviceStatus.ONLINE).count();
    }

    public long offlineDeviceCount() {
        return devices.stream().filter(d -> d.status() == DeviceStatus.OFFLINE).count();
    }
}
