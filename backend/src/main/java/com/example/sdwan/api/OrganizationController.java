package com.example.sdwan.api;

import com.example.sdwan.dto.OrganizationResponse;
import com.example.sdwan.service.SdwanQueryService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/organization")
@CrossOrigin(origins = "*")
public class OrganizationController {

    private final SdwanQueryService service;

    public OrganizationController(SdwanQueryService service) {
        this.service = service;
    }

    @GetMapping
    public OrganizationResponse getOrganization() {
        return service.getOrganization();
    }
}
