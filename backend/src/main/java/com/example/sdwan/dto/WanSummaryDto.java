package com.example.sdwan.dto;

public record WanSummaryDto(
        String interfaceName,
        double currentMbps,
        double averageMbps,
        double peakMbps
) {
}
