package com.example.sdwan.service;

import com.example.sdwan.data.MockDataStore;
import com.example.sdwan.domain.Device;
import com.example.sdwan.domain.DevicePort;
import com.example.sdwan.domain.DeviceStatus;
import com.example.sdwan.domain.Organization;
import com.example.sdwan.domain.Site;
import com.example.sdwan.domain.WanRange;
import com.example.sdwan.dto.DeviceDetailResponse;
import com.example.sdwan.dto.DeviceSummaryDto;
import com.example.sdwan.dto.OrganizationResponse;
import com.example.sdwan.dto.OverviewResponse;
import com.example.sdwan.dto.PortDto;
import com.example.sdwan.dto.SiteDetailResponse;
import com.example.sdwan.dto.SiteRefDto;
import com.example.sdwan.dto.SiteSnapshotDto;
import com.example.sdwan.dto.WanHistoryResponse;
import com.example.sdwan.dto.WanPointDto;
import com.example.sdwan.dto.WanSeriesDto;
import com.example.sdwan.dto.WanSummaryDto;
import com.example.sdwan.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Random;

@Service
public class SdwanQueryService {

    private final MockDataStore store;

    public SdwanQueryService(MockDataStore store) {
        this.store = store;
    }

    public OverviewResponse getOverview() {
        Organization organization = store.organization();
        List<SiteSnapshotDto> sites = organization.sites().stream().map(this::toSnapshot).toList();
        return new OverviewResponse(
                organization.name(),
                organization.sites().size(),
                organization.totalDeviceCount(),
                organization.healthySiteCount(),
                organization.degradedSiteCount(),
                organization.downSiteCount(),
                organization.onlineDeviceCount(),
                organization.offlineDeviceCount(),
                sites
        );
    }

    public OrganizationResponse getOrganization() {
        Organization organization = store.organization();
        List<SiteSnapshotDto> sites = organization.sites().stream().map(this::toSnapshot).toList();
        return new OrganizationResponse(
                organization.id(),
                organization.name(),
                organization.sites().size(),
                organization.healthySiteCount(),
                organization.degradedSiteCount(),
                organization.downSiteCount(),
                organization.totalDeviceCount(),
                sites
        );
    }

    public SiteDetailResponse getSite(String siteId) {
        Site site = store.findSite(siteId);
        if (site == null) {
            throw new ResourceNotFoundException("Site '" + siteId + "' was not found.");
        }
        List<DeviceSummaryDto> devices = site.devices().stream().map(this::toDeviceSummary).toList();
        return new SiteDetailResponse(
                site.id(),
                site.name(),
                site.status(),
                site.devices().size(),
                site.onlineDeviceCount(),
                site.offlineDeviceCount(),
                devices
        );
    }

    public DeviceDetailResponse getDevice(String deviceId) {
        Device device = store.findDevice(deviceId);
        if (device == null) {
            throw new ResourceNotFoundException("Device '" + deviceId + "' was not found.");
        }
        Site site = store.findSite(device.siteId());
        List<PortDto> wanPorts = device.wanPorts().stream().map(this::toPortDto).toList();
        List<PortDto> lanPorts = device.lanPorts().stream().map(this::toPortDto).toList();
        return new DeviceDetailResponse(
                device.id(),
                device.name(),
                device.role(),
                device.status(),
                device.uptime(),
                device.systemIp(),
                device.model(),
                new SiteRefDto(site.id(), site.name()),
                wanPorts,
                lanPorts
        );
    }

    public WanHistoryResponse getWanHistory(String deviceId, String rangeKey) {
        Device device = store.findDevice(deviceId);
        if (device == null) {
            throw new ResourceNotFoundException("Device '" + deviceId + "' was not found.");
        }
        WanRange range = WanRange.fromKey(rangeKey);

        List<WanSeriesDto> series = device.wanPorts().stream()
                .map(port -> buildSeries(device, port, range))
                .toList();
        List<WanSummaryDto> summary = series.stream().map(this::toSummary).toList();

        return new WanHistoryResponse(
                device.id(),
                device.name(),
                range.key(),
                range.resolutionLabel(),
                series,
                summary
        );
    }

    private WanSeriesDto buildSeries(Device device, DevicePort port, WanRange range) {
        int pointCount = range.pointCount();
        long bucketMillis = range.bucket().toMillis();
        long endMillis = store.seriesAnchor().toEpochMilli();
        boolean online = device.status() == DeviceStatus.ONLINE;

        double baseline = online ? baselineFor(device.id(), port.name()) : 0.0;
        double amplitude = baseline * 0.22;
        double period = Math.max(6, pointCount / 4.0);

        int seed = Objects.hash(device.id(), port.name());
        Random random = new Random(seed);

        List<WanPointDto> points = new java.util.ArrayList<>(pointCount);
        for (int i = 0; i < pointCount; i++) {
            long timestamp = endMillis - (long) (pointCount - 1 - i) * bucketMillis;
            double mbps;
            if (online) {
                double wave = Math.sin(i / period * 2 * Math.PI) * amplitude;
                double noise = random.nextGaussian() * (baseline * 0.06);
                mbps = Math.max(0, baseline + wave + noise);
            } else {
                mbps = 0.0;
            }
            points.add(new WanPointDto(timestamp, round(mbps)));
        }
        return new WanSeriesDto(port.name(), points);
    }

    private double baselineFor(String deviceId, String interfaceName) {
        int seed = Objects.hash(deviceId, interfaceName);
        double jitter = Math.abs(seed % 15);
        return "WAN1".equals(interfaceName) ? 45 + jitter : 20 + jitter;
    }

    private WanSummaryDto toSummary(WanSeriesDto series) {
        List<WanPointDto> points = series.points();
        double current = points.isEmpty() ? 0 : points.get(points.size() - 1).mbps();
        double average = points.stream().mapToDouble(WanPointDto::mbps).average().orElse(0);
        double peak = points.stream().mapToDouble(WanPointDto::mbps).max().orElse(0);
        return new WanSummaryDto(series.interfaceName(), round(current), round(average), round(peak));
    }

    private SiteSnapshotDto toSnapshot(Site site) {
        return new SiteSnapshotDto(
                site.id(),
                site.name(),
                site.status(),
                site.devices().size(),
                site.onlineDeviceCount(),
                site.offlineDeviceCount()
        );
    }

    private DeviceSummaryDto toDeviceSummary(Device device) {
        return new DeviceSummaryDto(
                device.id(),
                device.name(),
                device.role(),
                device.status(),
                device.uptime(),
                device.systemIp(),
                device.model()
        );
    }

    private PortDto toPortDto(DevicePort port) {
        return new PortDto(port.name(), port.ipAddress(), port.status());
    }

    private static double round(double value) {
        return Math.round(value * 10.0) / 10.0;
    }
}
