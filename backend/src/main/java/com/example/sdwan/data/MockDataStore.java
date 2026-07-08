package com.example.sdwan.data;

import com.example.sdwan.domain.Device;
import com.example.sdwan.domain.DevicePort;
import com.example.sdwan.domain.DeviceStatus;
import com.example.sdwan.domain.Organization;
import com.example.sdwan.domain.PortStatus;
import com.example.sdwan.domain.Site;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Deterministic in-memory mock dataset. Rebuilt once at startup so every
 * request during the process lifetime sees the same organization/site/device
 * shape, and WAN history is generated relative to a fixed anchor instant
 * rather than "now" so repeated calls stay reproducible.
 */
@Component
public class MockDataStore {

    private Organization organization;
    private final Map<String, Site> sitesById = new LinkedHashMap<>();
    private final Map<String, Device> devicesById = new LinkedHashMap<>();
    private final Instant seriesAnchor = Instant.now();

    @PostConstruct
    void init() {
        Site mumbai = new Site("mumbai-branch", "Mumbai-Branch", List.of(
                device("mum-edge-01", "MUM-EDGE-01", "mumbai-branch", "ACTIVE", DeviceStatus.ONLINE,
                        "5d 14h 32m", "10.1.1.1", "vEdge Cloud", 1),
                device("mum-edge-02", "MUM-EDGE-02", "mumbai-branch", "STANDBY", DeviceStatus.ONLINE,
                        "5d 14h 28m", "10.1.1.2", "vEdge Cloud", 2)
        ));

        Site bangalore = new Site("bangalore-branch", "Bangalore-Branch", List.of(
                device("blr-edge-01", "BLR-EDGE-01", "bangalore-branch", "ACTIVE", DeviceStatus.ONLINE,
                        "12d 3h 05m", "10.1.2.1", "vEdge 2000", 3),
                device("blr-edge-02", "BLR-EDGE-02", "bangalore-branch", "STANDBY", DeviceStatus.ONLINE,
                        "12d 2h 58m", "10.1.2.2", "vEdge 2000", 4)
        ));

        Site pune = new Site("pune-branch", "Pune-Branch", List.of(
                device("pun-edge-01", "PUN-EDGE-01", "pune-branch", "ACTIVE", DeviceStatus.ONLINE,
                        "2d 6h 41m", "10.1.3.1", "vEdge 1000", 5),
                device("pun-edge-02", "PUN-EDGE-02", "pune-branch", "STANDBY", DeviceStatus.OFFLINE,
                        "0m", "10.1.3.2", "vEdge 1000", 6)
        ));

        Site chennai = new Site("chennai-branch", "Chennai-Branch", List.of(
                device("chn-edge-01", "CHN-EDGE-01", "chennai-branch", "ACTIVE", DeviceStatus.OFFLINE,
                        "0m", "10.1.4.1", "vEdge 1000", 7),
                device("chn-edge-02", "CHN-EDGE-02", "chennai-branch", "STANDBY", DeviceStatus.OFFLINE,
                        "0m", "10.1.4.2", "vEdge 1000", 8)
        ));

        Site hyderabad = new Site("hyderabad-dc", "Hyderabad-DC", List.of(
                device("hyd-edge-01", "HYD-EDGE-01", "hyderabad-dc", "ACTIVE", DeviceStatus.ONLINE,
                        "31d 9h 12m", "10.1.5.1", "vEdge Cloud", 9)
        ));

        List<Site> sites = List.of(mumbai, bangalore, pune, chennai, hyderabad);
        this.organization = new Organization("acme-corporation", "Acme Corporation", sites);

        for (Site site : sites) {
            sitesById.put(site.id(), site);
            for (Device device : site.devices()) {
                devicesById.put(device.id(), device);
            }
        }
    }

    private static Device device(String id, String name, String siteId, String role, DeviceStatus status,
                                  String uptime, String systemIp, String model, int globalIndex) {
        boolean online = status == DeviceStatus.ONLINE;
        PortStatus portStatus = online ? PortStatus.UP : PortStatus.DOWN;
        List<DevicePort> ports = List.of(
                new DevicePort("WAN1", "100.64." + globalIndex + ".1", portStatus, true),
                new DevicePort("WAN2", "100.64." + globalIndex + ".2", portStatus, true),
                new DevicePort("LAN1", "192.168." + globalIndex + ".1/24", portStatus, false),
                new DevicePort("LAN2", "192.168." + (globalIndex + 50) + ".1/24", portStatus, false),
                new DevicePort("LAN3", "192.168." + (globalIndex + 100) + ".1/24", portStatus, false)
        );
        return new Device(id, name, siteId, role, status, uptime, systemIp, model, ports);
    }

    public Organization organization() {
        return organization;
    }

    public Site findSite(String siteId) {
        return sitesById.get(siteId);
    }

    public Device findDevice(String deviceId) {
        return devicesById.get(deviceId);
    }

    public Instant seriesAnchor() {
        return seriesAnchor;
    }
}
