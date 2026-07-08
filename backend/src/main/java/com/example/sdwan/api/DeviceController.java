package com.example.sdwan.api;

import com.example.sdwan.dto.DeviceDetailResponse;
import com.example.sdwan.dto.WanHistoryResponse;
import com.example.sdwan.service.SdwanQueryService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/devices")
@CrossOrigin(origins = "*")
public class DeviceController {

    private final SdwanQueryService service;

    public DeviceController(SdwanQueryService service) {
        this.service = service;
    }

    @GetMapping("/{deviceId}")
    public DeviceDetailResponse getDevice(@PathVariable String deviceId) {
        return service.getDevice(deviceId);
    }

    @GetMapping("/{deviceId}/wan-history")
    public WanHistoryResponse getWanHistory(
            @PathVariable String deviceId,
            @RequestParam(name = "range", defaultValue = "6h") String range) {
        return service.getWanHistory(deviceId, range);
    }
}
