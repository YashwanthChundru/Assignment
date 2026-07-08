package com.example.sdwan.dto;

import java.util.List;

public record WanHistoryResponse(
        String deviceId,
        String deviceName,
        String range,
        String resolution,
        List<WanSeriesDto> series,
        List<WanSummaryDto> summary
) {
}
