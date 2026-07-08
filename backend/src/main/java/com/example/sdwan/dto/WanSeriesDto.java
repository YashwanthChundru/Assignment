package com.example.sdwan.dto;

import java.util.List;

public record WanSeriesDto(
        String interfaceName,
        List<WanPointDto> points
) {
}
