package com.example.sdwan.api;

import com.example.sdwan.dto.SiteDetailResponse;
import com.example.sdwan.service.SdwanQueryService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sites")
@CrossOrigin(origins = "*")
public class SiteController {

    private final SdwanQueryService service;

    public SiteController(SdwanQueryService service) {
        this.service = service;
    }

    @GetMapping("/{siteId}")
    public SiteDetailResponse getSite(@PathVariable String siteId) {
        return service.getSite(siteId);
    }
}
