package com.example.sdwan.api;

import com.example.sdwan.dto.OverviewResponse;
import com.example.sdwan.service.SdwanQueryService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/overview")
@CrossOrigin(origins = "*")
public class OverviewController {

    private final SdwanQueryService service;

    public OverviewController(SdwanQueryService service) {
        this.service = service;
    }

    @GetMapping
    public OverviewResponse getOverview() {
        return service.getOverview();
    }
}
