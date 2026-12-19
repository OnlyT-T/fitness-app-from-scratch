package com.progressfit.backend.dto;

import java.math.BigDecimal;

public record RunningSummaryResponse (
    Long totalRuns,
    BigDecimal totalDistanceKm,
    Long totalDurationSec,
    BigDecimal averagePace // Minutes Per Km
) {}
