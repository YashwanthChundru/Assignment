package com.example.sdwan.domain;

import com.example.sdwan.exception.InvalidRequestException;

import java.time.Duration;

/**
 * Supported WAN history windows. Each range maps to a bucket resolution so
 * payload size stays roughly constant regardless of how wide the window is.
 */
public enum WanRange {
    ONE_HOUR("1h", Duration.ofHours(1), Duration.ofMinutes(1), "1m"),
    SIX_HOURS("6h", Duration.ofHours(6), Duration.ofMinutes(5), "5m"),
    TWENTY_FOUR_HOURS("24h", Duration.ofHours(24), Duration.ofMinutes(15), "15m"),
    SEVEN_DAYS("7d", Duration.ofDays(7), Duration.ofHours(1), "1h");

    private final String key;
    private final Duration span;
    private final Duration bucket;
    private final String resolutionLabel;

    WanRange(String key, Duration span, Duration bucket, String resolutionLabel) {
        this.key = key;
        this.span = span;
        this.bucket = bucket;
        this.resolutionLabel = resolutionLabel;
    }

    public String key() {
        return key;
    }

    public Duration span() {
        return span;
    }

    public Duration bucket() {
        return bucket;
    }

    public String resolutionLabel() {
        return resolutionLabel;
    }

    public int pointCount() {
        return (int) (span.toMillis() / bucket.toMillis());
    }

    public static WanRange fromKey(String key) {
        for (WanRange range : values()) {
            if (range.key.equalsIgnoreCase(key)) {
                return range;
            }
        }
        throw new InvalidRequestException(
                "Unsupported range '" + key + "'. Expected one of: 1h, 6h, 24h, 7d.");
    }
}
